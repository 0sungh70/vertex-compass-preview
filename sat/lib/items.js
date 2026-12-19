/* VXItems — 빈 자리표시 스텁 (2026-12-19)
 *
 * 공개 프리뷰 저장소의 /sat/ 경로로 정본 문항·정답 키가 그대로 내려가지 않도록
 * 문항 데이터를 내리고 빈 API만 남겼다. 문항 본문·정답·해설은 이 파일에 없다.
 * 정본 문항 데이터는 비공개 작업 공간(vertex-digital-sat v1.4.1 / v1.5)에만 둔다.
 */
(function (root) {
  'use strict';

  var TAG = '[샘플 문항 · 자체 제작]';

  var STAGES = [
    { key: 'rw-m1', section: 'rw', label: 'Reading & Writing', module: 'Module 1', minutes: 32, officialCount: 25, phase: 1 },
    { key: 'rw-m2', section: 'rw', label: 'Reading & Writing', module: 'Module 2', minutes: 32, officialCount: 25, phase: 2 },
    { key: 'math-m1', section: 'math', label: 'Math', module: 'Module 1', minutes: 35, officialCount: 20, phase: 3 },
    { key: 'math-m2', section: 'math', label: 'Math', module: 'Module 2', minutes: 35, officialCount: 20, phase: 4 }
  ];

  var SKILL_LABEL = {
    'information-and-ideas': '정보와 사고',
    'craft-and-structure': '글의 구성과 표현',
    'expression-of-ideas': '아이디어의 표현',
    'standard-english': '표준 영어 문법',
    algebra: '대수',
    'advanced-math': '고급 수학',
    'problem-solving-data': '문제 해결과 자료 분석',
    'geometry-trig': '기하와 삼각법'
  };

  function stage(key) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].key === key) return STAGES[i];
    throw new RangeError('알 수 없는 단계: ' + key);
  }

  function itemsFor(key, tier) { return []; }

  function isSecondModule(key) {
    return stage(key).phase % 2 === 0;
  }

  function displayItems(key, tiers) { return []; }

  function scoringItems(key, tier) { return []; }

  function evidenceOffset(item) { return null; }

  function allItems() { return []; }

  root.VXItems = {
    TAG: TAG,
    STAGES: STAGES,
    SKILL_LABEL: SKILL_LABEL,
    stage: stage,
    itemsFor: itemsFor,
    isSecondModule: isSecondModule,
    displayItems: displayItems,
    scoringItems: scoringItems,
    evidenceOffset: evidenceOffset,
    allItems: allItems
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

if (typeof module === 'object' && module.exports) module.exports = (typeof globalThis!=='undefined'?globalThis:this).VXItems;
