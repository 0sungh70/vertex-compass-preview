/* 페이스메이커 — 문항별 소요 시간 집계 (v1.3)
 *
 * 근거: 공식 평균 문항 시간은 공개된 시험 구성을 산술로 나눠 구한 값이다.
 *   R&W 54문항 / 64분 ≈ 71.1초, Math 44문항 / 70분 ≈ 95.5초.
 *   이 파일의 "오래 걸린 문항 기준"은 그 평균의 1.5배로 둔 내부 코칭 기준이며,
 *   공식 규정값이 아니다. 화면에는 '시간이 더 걸린 문항'처럼 중립적으로 표기한다(낙인 표현 금지).
 *
 * 개인정보: 집계는 메모리에서만 한다. 저장·전송·서버 기록 없음.
 */
(function (root) {
  'use strict';

  var OFFICIAL = {
    rw: { items: 54, minutes: 64, secPerItem: 71.1, source: 'R&W 54문항 / 64분 기준 평균' },
    math: { items: 44, minutes: 70, secPerItem: 95.5, source: 'Math 44문항 / 70분 기준 평균' }
  };

  var SLOW_FACTOR = 1.5;   // 내부 코칭 기준: 평균의 1.5배를 넘으면 '시간이 더 걸린 문항'으로 본다.

  function targetSec(section) {
    if (!OFFICIAL[section]) throw new RangeError('section은 rw 또는 math여야 합니다.');
    return OFFICIAL[section].secPerItem;
  }

  function slowLimitSec(section) {
    return Math.round(targetSec(section) * SLOW_FACTOR);
  }

  function validate(records) {
    if (!Array.isArray(records)) throw new TypeError('기록 배열이 필요합니다.');
    records.forEach(function (r) {
      if (!r || typeof r.id !== 'string' || r.id === '') throw new TypeError('각 기록에는 id가 필요합니다.');
      if (typeof r.sec !== 'number' || !isFinite(r.sec) || r.sec < 0) {
        throw new RangeError('소요 시간은 0 이상의 유한수여야 합니다: ' + r.id);
      }
    });
  }

  // records: [{ id, sec, answered:boolean, flagged:boolean }]
  function summarize(section, records) {
    validate(records);
    var target = targetSec(section);
    var limit = slowLimitSec(section);
    var total = 0;
    var over = [];
    var skip = [];
    records.forEach(function (r) {
      total += r.sec;
      if (r.sec > limit) {
        over.push(r.id);
        if (!r.answered) skip.push(r.id);
      }
    });
    var avg = records.length ? total / records.length : 0;
    var sorted = records.slice().sort(function (a, b) { return b.sec - a.sec; });
    return {
      section: section,
      count: records.length,
      totalSec: Math.round(total),
      avgSec: Math.round(avg),
      targetSec: Math.round(target),
      slowLimitSec: limit,
      slowFactor: SLOW_FACTOR,
      slowIds: over,
      skipCandidateIds: skip,
      slowest: sorted.slice(0, 2).map(function (r) { return { id: r.id, sec: r.sec }; }),
      officialNote: OFFICIAL[section].source,
      policy: '내부 코칭 기준(공식 규정 아님) · 기기 안에서만 계산, 서버 저장 없음'
    };
  }

  // 남은 시간 대비 다음 문항에 쓸 수 있는 시간(초). 남은 문항이 없으면 null.
  function budgetSec(remainingSec, remainingItems) {
    if (typeof remainingSec !== 'number' || typeof remainingItems !== 'number') throw new TypeError('숫자가 필요합니다.');
    if (remainingSec < 0 || remainingItems < 0) throw new RangeError('음수는 허용하지 않습니다.');
    if (remainingItems === 0) return null;
    return Math.floor(remainingSec / remainingItems);
  }

  root.VXPace = {
    OFFICIAL: OFFICIAL,
    SLOW_FACTOR: SLOW_FACTOR,
    targetSec: targetSec,
    slowLimitSec: slowLimitSec,
    summarize: summarize,
    budgetSec: budgetSec
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

if (typeof module === 'object' && module.exports) module.exports = (typeof globalThis!=='undefined'?globalThis:this).VXPace;
