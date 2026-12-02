/* 모듈 2 난이도 배정 — 내부 난이도 모형 (v1.4)
 *
 * 원칙 (v1.4 확정 A):
 *  - 배정 기준(수치)은 내부 계산에만 쓰고, 화면·반환값·문구 어디에도 내보내지 않는다.
 *  - "공식 규칙"처럼 읽히는 문구(예: 특정 기관의 방식이라는 표현)를 쓰지 않는다.
 *  - 배정 결과 화면에는 "어느 난이도 모듈로 이어졌는지"와 응시한 모듈 1의 정답 수만 보여 준다.
 *  - 모듈 2 문항 난이도가 모듈 1 수행에 따라 달라지는 구조만 재현한 자체 모형이며,
 *    공식 알고리즘의 재현이 아니다.
 */
(function (root) {
  'use strict';

  // 내부 모형 설정 — 여기 값은 라우팅 계산에만 쓰고 밖으로 내보내지 않는다.
  var MODEL = {
    version: 'route-model-v1.4-internal',
    internalThreshold: 2 / 3
  };

  function assertResult(result) {
    if (!result || typeof result !== 'object') throw new TypeError('채점 결과 객체가 필요합니다.');
    var correct = result.correct;
    var total = result.total;
    if (typeof correct !== 'number' || typeof total !== 'number') throw new TypeError('correct/total은 숫자여야 합니다.');
    if (!isFinite(correct) || !isFinite(total)) throw new RangeError('correct/total은 유한수여야 합니다.');
    if (Math.floor(correct) !== correct || Math.floor(total) !== total) throw new RangeError('correct/total은 정수여야 합니다.');
    if (total < 1) throw new RangeError('문항 수가 0이면 배정할 수 없습니다.');
    if (correct < 0 || correct > total) throw new RangeError('correct는 0 이상 total 이하여야 합니다.');
  }

  // 모듈 1 채점 결과 → 모듈 2 tier
  // 반환값에는 tier 외에 학습자 화면에 노출하면 안 되는 기준값·규칙 문자열을 담지 않는다.
  function route(result) {
    assertResult(result);
    var accuracy = result.correct / result.total;
    var tier = accuracy >= MODEL.internalThreshold ? 'hard' : 'easy';
    return {
      tier: tier,
      accuracy: Math.round(accuracy * 1000) / 1000,
      model: MODEL.version
    };
  }

  // tier에 맞는 문항만, 번호 순서로 반환. 다른 tier 문항이 섞이면 오류(조용한 혼입 방지).
  function assignModule2(items, tier) {
    if (tier !== 'hard' && tier !== 'easy') throw new RangeError('tier는 hard 또는 easy여야 합니다.');
    if (!Array.isArray(items)) throw new TypeError('문항 배열이 필요합니다.');
    var picked = items.filter(function (it) { return it.tier === tier; });
    var foreign = items.filter(function (it) { return it.tier && it.tier !== tier; });
    if (foreign.length) {
      return { items: picked, excluded: foreign.length, mixed: foreign.map(function (it) { return it.id; }) };
    }
    return { items: picked.slice().sort(function (a, b) { return a.number - b.number; }), excluded: 0, mixed: [] };
  }

  // 화면 안내 문구. 정답률·배정 기준 같은 수치를 넣지 않는다.
  function describe(decision, sectionLabel) {
    if (!decision || (decision.tier !== 'hard' && decision.tier !== 'easy')) {
      throw new RangeError('decision.tier는 hard 또는 easy여야 합니다.');
    }
    return (sectionLabel ? sectionLabel + ' ' : '') + 'Module 2는 ' +
      (decision.tier === 'hard' ? '상위 난이도 모듈' : '기본 난이도 모듈') + '로 이어집니다.';
  }

  root.VXRouting = {
    MODEL_VERSION: MODEL.version,
    route: route,
    assignModule2: assignModule2,
    describe: describe
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

if (typeof module === 'object' && module.exports) module.exports = (typeof globalThis!=='undefined'?globalThis:this).VXRouting;
