/* VERTEX EDUCATION Digital SAT — 결정론적 채점기 + 자체 추정 점수 모델 (v1.4)
 *
 * 원칙
 *  - 순수 함수만 둔다. Date.now()/Math.random()/네트워크/DB 접근 없음.
 *  - 같은 입력 → 같은 출력. 부동소수 비교는 명시된 tolerance로만 한다.
 *  - AI는 점수를 만들지 않는다. AI는 해설만 만들고, 점수는 이 모듈만 계산한다.
 *
 * 추정 점수 모델 (v1.4 확정 B)
 *  - 총점 1600점 만점, 영역별 200~800. 다만 이는 **Vertex 자체 모델의 추정치**이며
 *    공식 점수가 아니다. 화면에는 항상 같은 시야에 다음 문구를 함께 표시한다.
 *      "Vertex 자체 모델 추정치, 실제 시험과 다를 수 있음"
 *      "Vertex internal model estimate — may differ from official SAT scores"
 *  - 모델: 진단 문항 정답률 → 200~800 선형 보간(0% = 200, 50% = 400, 100% = 800), 10점 단위 반올림.
 *    공식 변환표를 쓰지 않는다(공식 폼별 변환표는 공개되어 있지 않고, 우리 문항은 자체 제작 20개 축소판이다).
 *  - 공식 점수 예측 정확도를 주장하지 않는다. 증감 추이·상대 위치 참고용이다.
 *
 * 미확정(실서비스 전 결정 필요)
 *  - SPR(주관식) 정답 인정 형식(분수/소수/반복소수 허용 범위): 공식 규정 확인 필요.
 *  - tolerance 기본 0 은 "정확히 같은 값"만 인정한다는 뜻이며, 실제 인정 범위는 위 항목과 함께 확정해야 한다.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.VXScoring = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var CHOICES = ['A', 'B', 'C', 'D'];
  var SCALE_TABLE_VERSION = 'vertex-model-2026-12';

  // 화면에 점수와 함께 반드시 붙는 표기 (v1.4 확정 B). 다른 화면·리포트도 이 상수를 쓴다.
  var ESTIMATE_LABEL = {
    ko: 'Vertex 자체 모델 추정치, 실제 시험과 다를 수 있음',
    en: 'Vertex internal model estimate — may differ from official SAT scores'
  };
  var MAX_TOTAL = 1600;
  var SECTION_MIN = 200;
  var SECTION_MAX = 800;

  // 정답률 → 영역 점수(200~800) 앵커. 0% = 200, 50% = 400, 100% = 800, 구간별 선형 보간.
  var SCALE_ANCHORS = [[0, 200], [0.5, 400], [1, 800]];

  // 전체 길이 폼(정식 시험 문항 수) 참조값 — toScale()의 분모로만 쓴다.
  var FULL_FORM_COUNTS = { rw: 27, math: 22 };

  function normalizeChoice(value) {
    if (value === null || value === undefined) return null;
    var s = String(value).trim().toUpperCase();
    return CHOICES.indexOf(s) === -1 ? null : s;
  }

  // SPR 입력 파싱 — 허용 형식만 통과시키고 나머지는 null(명시적 거부)로 돌려준다.
  //   허용: "5", " 5.0 ", ".5", "-3/4", "+2"
  //   거부: "1 2", "1,2", "1,250", "1 / 2", "1.2.3", "Infinity", "NaN", 400자리 숫자열(Number가 Infinity)
  //   ※ v1은 내부 공백·쉼표를 지워 "1 2"를 12로, "1,2"를 12로 바꿨다. 다른 숫자로 조용히
  //     바뀌면 채점이 틀어지므로, 공백·쉼표가 낀 입력은 값으로 해석하지 않는다.
  //   ※ 공식 SPR 인정 형식(천 단위 쉼표 허용 여부·반복소수 등)은 아직 공식 규정 대조 전이다.
  //     이 함수는 "입력을 다른 숫자로 바꾸지 않는다"는 보수적 규칙만 지킨다.
  var NUMBER_RE = /^[+-]?(\d+(?:\.\d+)?|\.\d+)$/;
  var FRACTION_RE = /^([+-]?)(\d+(?:\.\d+)?|\.\d+)\/(\d+(?:\.\d+)?|\.\d+)$/;

  function parseNumeric(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value !== 'string' && typeof value !== 'boolean') return null;
    var s = String(value).trim();
    if (s === '') return null;
    if (/\s/.test(s)) return null;             // 내부 공백: "1 2" → 거부
    if (s.indexOf(',') !== -1) return null;    // 쉼표: "1,2"·"1,250" → 거부
    var frac = FRACTION_RE.exec(s);
    if (frac) {
      var den = parseFloat(frac[3]);
      if (!Number.isFinite(den) || den === 0) return null;
      var v = parseFloat(frac[2]) / den;
      if (!Number.isFinite(v)) return null;
      return frac[1] === '-' ? -v : v;
    }
    if (!NUMBER_RE.test(s)) return null;
    // v1.2: 자릿수가 큰 숫자 문자열(예: 400자리)은 Number(s)가 Infinity가 된다.
    //   Infinity를 값으로 돌려주면 |Infinity - key| = Infinity라 조용히 '오답'이 되고,
    //   tolerance도 의미를 잃는다. 유한수가 아니면 null(명시적 거부)로 돌려준다.
    var n = Number(s);
    return Number.isFinite(n) ? n : null;
  }

  function gradeItem(item, response, options) {
    var tolerance = options && typeof options.tolerance === 'number' ? options.tolerance : 0;
    if (response === null || response === undefined || String(response).trim() === '') {
      return { status: 'blank', correct: false };
    }
    if (item.type === 'spr') {
      var given = parseNumeric(response);
      if (given === null) return { status: 'unparsable', correct: false };
      var key = parseNumeric(item.answer);
      if (key === null) return { status: 'key_error', correct: false };
      var ok = Math.abs(given - key) <= tolerance;
      return { status: ok ? 'correct' : 'incorrect', correct: ok };
    }
    var picked = normalizeChoice(response);
    if (picked === null) return { status: 'unparsable', correct: false };
    var correct = picked === normalizeChoice(item.answer);
    return { status: correct ? 'correct' : 'incorrect', correct: correct };
  }

  // items: [{id, type:'mc'|'spr', answer, skill}], responses: {itemId: 'A' | '5'}
  function gradeSection(items, responses, options) {
    var perSkill = {};
    var details = [];
    var raw = 0;
    var blank = 0;

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var result = gradeItem(item, responses ? responses[item.id] : null, options);
      if (result.status === 'blank') blank++;
      if (result.correct) raw++;
      var skill = item.skill || 'unknown';
      if (!perSkill[skill]) perSkill[skill] = { correct: 0, total: 0 };
      perSkill[skill].total++;
      if (result.correct) perSkill[skill].correct++;
      details.push({ id: item.id, status: result.status, correct: result.correct });
    }

    return {
      raw: raw,
      total: items.length,
      answered: items.length - blank,
      blank: blank,
      perSkill: perSkill,
      details: details
    };
  }

  function clamp(value, lo, hi) {
    return Math.min(hi, Math.max(lo, value));
  }

  // 정답률(0~1) → 영역 추정 점수(200~800). 앵커 구간 선형 보간 후 10점 단위 반올림.
  // 입력 검증: 비숫자 → TypeError, NaN/Infinity/범위 밖 → RangeError (조용한 클램프 없음).
  function accuracyToScale(accuracy) {
    if (typeof accuracy !== 'number') throw new TypeError('accuracy must be a number, got ' + typeof accuracy);
    if (!Number.isFinite(accuracy)) throw new RangeError('accuracy must be finite, got ' + accuracy);
    if (accuracy < 0 || accuracy > 1) throw new RangeError('accuracy out of range 0..1, got ' + accuracy);
    var scale = SCALE_ANCHORS[SCALE_ANCHORS.length - 1][1];
    for (var i = 1; i < SCALE_ANCHORS.length; i++) {
      if (accuracy <= SCALE_ANCHORS[i][0]) {
        var a = SCALE_ANCHORS[i - 1];
        var b = SCALE_ANCHORS[i];
        var t = b[0] === a[0] ? 0 : (accuracy - a[0]) / (b[0] - a[0]);
        scale = a[1] + t * (b[1] - a[1]);
        break;
      }
    }
    return clamp(Math.round(scale / 10) * 10, SECTION_MIN, SECTION_MAX);
  }

  // 정식 시험 문항 수(27/22) 기준 참조 변환. (전체 길이 폼과 비교할 때만 쓰는 참조 함수)
  //   진단 프로토타입의 점수는 computeReport()가 실제 응시 문항 수로 계산한다.
  function toScale(raw, section) {
    if (!FULL_FORM_COUNTS[section]) throw new Error('unknown section: ' + section);
    if (typeof raw !== 'number') throw new TypeError('toScale: raw must be a number, got ' + typeof raw);
    if (!Number.isFinite(raw)) throw new RangeError('toScale: raw must be finite, got ' + raw);
    var total = FULL_FORM_COUNTS[section];
    if (raw < 0 || raw > total) {
      throw new RangeError('toScale: raw out of range 0..' + total + ', got ' + raw);
    }
    return accuracyToScale(Math.round(raw) / total);
  }

  // sections: {rw: {...gradeSection}, math: {...gradeSection}}
  function computeReport(sections) {
    if (!sections || !sections.rw || !sections.math) throw new TypeError('rw/math 섹션이 필요합니다.');
    ['rw', 'math'].forEach(function (key) {
      var s = sections[key];
      if (typeof s.raw !== 'number' || typeof s.total !== 'number') throw new TypeError(key + ': raw/total은 숫자여야 합니다.');
      if (!Number.isFinite(s.raw) || !Number.isFinite(s.total)) throw new RangeError(key + ': raw/total은 유한수여야 합니다.');
      if (s.total < 1) throw new RangeError(key + ': 문항 수가 0이면 점수를 낼 수 없습니다.');
      if (s.raw < 0 || s.raw > s.total) throw new RangeError(key + ': raw는 0 이상 total 이하여야 합니다.');
    });
    var rw = accuracyToScale(sections.rw.raw / sections.rw.total);
    var math = accuracyToScale(sections.math.raw / sections.math.total);
    return {
      modelVersion: SCALE_TABLE_VERSION,
      scaleTableVersion: SCALE_TABLE_VERSION,   // v1.3 호환 키(같은 모델 버전 값)
      estimate: true,
      label: ESTIMATE_LABEL,
      maxTotal: MAX_TOTAL,
      sectionRange: [SECTION_MIN, SECTION_MAX],
      sections: {
        rw: { raw: sections.rw.raw, total: sections.rw.total, scale: rw, perSkill: sections.rw.perSkill },
        math: { raw: sections.math.raw, total: sections.math.total, scale: math, perSkill: sections.math.perSkill }
      },
      total: rw + math
    };
  }

  return {
    CHOICES: CHOICES,
    SCALE_TABLE_VERSION: SCALE_TABLE_VERSION,
    ESTIMATE_LABEL: ESTIMATE_LABEL,
    MAX_TOTAL: MAX_TOTAL,
    SECTION_RANGE: [SECTION_MIN, SECTION_MAX],
    normalizeChoice: normalizeChoice,
    parseNumeric: parseNumeric,
    gradeItem: gradeItem,
    gradeSection: gradeSection,
    accuracyToScale: accuracyToScale,
    toScale: toScale,
    computeReport: computeReport
  };
});
