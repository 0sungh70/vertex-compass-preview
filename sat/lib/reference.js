/* 수학 참조표 — 이 프로젝트에서 직접 작성한 원본 24개 항목 (v1.4)
 *
 * v1.4 확정 C: 외부 정리본 인용과 라이선스 표기를 전부 폐기하고,
 *   교과 공통 개념을 이 프로젝트가 자기 문구로 다시 정리했다. 다른 곳의 문장·구성·도해를 옮기지 않았다.
 *   - 이전 버전이 쓰던 외부 참조표와 라이선스 표기·항목별 링크는 코드·데이터·UI에서 모두 제거했다.
 *   - 항목 선택·순서·제목·설명 문구는 이 파일에서 새로 정한 것이다.
 *   - 특정 출판물이나 시험 주관 기관의 공식 참조표가 아니며, 공식 참조표와 같다고 주장하지 않는다.
 *   - 외부 링크를 두지 않는다(화면이 오프라인에서도 그대로 동작해야 한다).
 *   - 수식 표기는 화면 가독성을 위해 ASCII/유니코드 혼용: x^2, √, ·, ÷, ±.
 */
(function (root) {
  'use strict';

  var SOURCE_NOTE =
    '이 참조표는 수학 공통 개념을 이 프로젝트에서 직접 정리한 것입니다. ' +
    '특정 기관의 공식 참조표가 아니며, 시험 화면에 제공되는 공식 참조표와 같다고 주장하지 않습니다.';

  var DOMAINS = ['Algebra', 'Advanced Math', 'Problem-Solving and Data Analysis', 'Geometry and Trigonometry'];

  var ENTRIES = [
    /* ---- Algebra ---- */
    {
      n: 1, domain: 'Algebra', title: '직선의 식과 기울기',
      formulas: ['y = mx + b', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'],
      note: '기울기 m은 x가 1 늘 때 y가 얼마나 변하는지, b는 x = 0일 때의 y값(그래프가 y축과 만나는 점)이다.'
    },
    {
      n: 2, domain: 'Algebra', title: '평행과 수직',
      formulas: ['평행: m₁ = m₂', '수직: m₁ · m₂ = −1'],
      note: '두 직선이 평행하면 기울기가 같고, 수직이면 기울기의 곱이 −1이 된다(한쪽이 0이면 다른 쪽은 정의되지 않음).'
    },
    {
      n: 3, domain: 'Algebra', title: '해가 없는 식과 항등식',
      formulas: ['ax + b = cx + d', '해 없음: a = c 이고 b ≠ d', '모든 x가 해: a = c 이고 b = d'],
      note: '양변을 정리했을 때 x항이 사라지고 남은 등식이 거짓이면 해가 없고, 참이면 모든 x가 해가 된다.'
    },
    {
      n: 4, domain: 'Algebra', title: '혼합·농도 문제',
      formulas: ['(농도₁ × 양₁) + (농도₂ × 양₂) = 농도 × (양₁ + 양₂)'],
      note: '섞기 전 각각의 "성분의 양"을 더한 것이 섞은 뒤 성분의 양과 같다는 식으로 세운다.'
    },

    /* ---- Advanced Math ---- */
    {
      n: 5, domain: 'Advanced Math', title: '지수 법칙',
      formulas: ['a^m · a^n = a^(m+n)', 'a^m ÷ a^n = a^(m−n)', '(a^m)^n = a^(mn)', 'a^0 = 1 (a ≠ 0)'],
      note: '밑이 같을 때 곱은 지수의 합, 나눗셈은 지수의 차, 괄호의 거듭제곱은 지수의 곱이 된다.'
    },
    {
      n: 6, domain: 'Advanced Math', title: '분수 지수와 근호',
      formulas: ['a^(1/n) = ⁿ√a', 'a^(m/n) = ⁿ√(a^m)'],
      note: '분모는 근의 종류(몇 제곱근인지), 분자는 근 안쪽의 거듭제곱을 뜻한다.'
    },
    {
      n: 7, domain: 'Advanced Math', title: '이차식 인수분해',
      formulas: ['x² + (p + q)x + pq = (x + p)(x + q)', '(a + b)² = a² + 2ab + b²', '(a − b)² = a² − 2ab + b²'],
      note: '곱해서 상수항, 더해서 x의 계수가 되는 두 수를 찾는다. 완전제곱식은 그 두 수가 같을 때다.'
    },
    {
      n: 8, domain: 'Advanced Math', title: '이차함수의 세 가지 형태',
      formulas: ['표준형: y = ax² + bx + c', '꼭짓점형: y = a(x − h)² + k', '인수형: y = a(x − r₁)(x − r₂)'],
      note: '꼭짓점형에서는 (h, k)가 꼭짓점, 인수형에서는 r₁·r₂가 x절편이다. a의 부호가 위아래로 열리는 방향을 정한다.'
    },
    {
      n: 9, domain: 'Advanced Math', title: '판별식',
      formulas: ['D = b² − 4ac', 'D > 0: 서로 다른 두 실근', 'D = 0: 중근(한 개의 실근)', 'D < 0: 실근 없음'],
      note: '이차방정식 ax² + bx + c = 0의 실근 개수는 판별식의 부호로 결정된다.'
    },
    {
      n: 10, domain: 'Advanced Math', title: '지수적 증가와 감소',
      formulas: ['증가: y = a(1 + r)^t', '감소: y = a(1 − r)^t', 'T마다 2배: y = a · 2^(t ÷ T)'],
      note: 'r은 한 번의 변화율, t는 변화가 반복된 횟수다. "매 T마다 2배"처럼 주기가 주어지면 지수를 t ÷ T로 쓴다.'
    },
    {
      n: 11, domain: 'Advanced Math', title: '그래프의 이동과 대칭',
      formulas: ['f(x) + k: 위로 k', 'f(x − h): 오른쪽 h', '−f(x): x축 대칭', 'a · f(x): 세로로 a배'],
      note: '함수 안쪽(x 쪽)을 바꾸면 좌우로, 바깥쪽을 바꾸면 위아래로 움직인다. 부호가 반대 방향으로 느껴지는 것이 정상이다.'
    },

    /* ---- Problem-Solving and Data Analysis ---- */
    {
      n: 12, domain: 'Problem-Solving and Data Analysis', title: '단위 환산',
      formulas: ['(값) × (바꿀 단위 ÷ 현재 단위) = (같은 양, 다른 단위)'],
      note: '없애려는 단위가 분모에 오도록 분수를 곱한다. 예: ft/min → yd/hr는 (1 yd ÷ 3 ft)와 (60 min ÷ 1 hr)를 곱한다.'
    },
    {
      n: 13, domain: 'Problem-Solving and Data Analysis', title: '퍼센트 변화',
      formulas: ['새 값 = 원래 값 × (1 ± r)', '연속 변화: 원래 값 × (1 ± r₁) × (1 ± r₂)'],
      note: '할인이 두 번 이어지면 두 비율을 더하지 말고 곱한다. 20% 할인 뒤 25% 할인은 0.8 × 0.75 = 0.6, 즉 원가의 60%다.'
    },
    {
      n: 14, domain: 'Problem-Solving and Data Analysis', title: '평균·중앙값·범위',
      formulas: ['평균 = 값의 합 ÷ 개수', '중앙값 = 크기 순으로 늘어놓은 가운데 값', '범위 = 최댓값 − 최솟값'],
      note: '자료가 한쪽으로 치우치면 평균과 중앙값이 달라진다. 값 하나가 크게 바뀌면 평균이 더 크게 흔들린다.'
    },
    {
      n: 15, domain: 'Problem-Solving and Data Analysis', title: '확률',
      formulas: ['P(A) = A가 일어나는 경우 ÷ 전체 경우', 'P(A 그리고 B) = P(A) × P(B) (서로 영향 없을 때)'],
      note: '확률은 0과 1 사이 값이며, "일어나지 않을 확률"은 1 − P(A)다.'
    },
    {
      n: 16, domain: 'Problem-Solving and Data Analysis', title: '표본 추정과 오차범위',
      formulas: ['참값 ≈ 추정값 ± 오차범위'],
      note: '표본이 커지면 오차범위가 좁아져 추정이 정밀해진다. 오차범위 안의 두 추정값 차이는 실제 차이라고 단정할 수 없다.'
    },

    /* ---- Geometry and Trigonometry ---- */
    {
      n: 17, domain: 'Geometry and Trigonometry', title: '각의 관계',
      formulas: ['삼각형 내각의 합 = 180°', '직선 위의 이웃한 두 각 = 180°', '평행선의 동위각·엇각은 서로 같다'],
      note: '평행선과 한 직선이 만날 때 생기는 각은 크기가 같은 것끼리 짝을 이룬다.'
    },
    {
      n: 18, domain: 'Geometry and Trigonometry', title: '닮음비와 넓이·부피',
      formulas: ['닮음비 k: 둘레 × k, 넓이 × k², 부피 × k³'],
      note: '길이가 k배면 넓이는 k를 두 번, 부피는 k를 세 번 곱한 만큼 변한다.'
    },
    {
      n: 19, domain: 'Geometry and Trigonometry', title: '원의 방정식과 원의 측정',
      formulas: ['(x − h)² + (y − k)² = r²', '둘레 = 2πr', '넓이 = πr²'],
      note: '중심이 (h, k), 반지름이 r인 원이다. 지름의 양 끝점이 주어지면 중심은 두 점의 중점이다.'
    },
    {
      n: 20, domain: 'Geometry and Trigonometry', title: '직각삼각형과 피타고라스 정리',
      formulas: ['a² + b² = c² (c는 빗변)', '45°-45°-90°: 1 : 1 : √2', '30°-60°-90°: 1 : √3 : 2'],
      note: '직각삼각형에서 두 변을 알면 나머지 한 변을 구할 수 있다. 특수각은 변의 비율이 정해져 있다.'
    },
    {
      n: 21, domain: 'Geometry and Trigonometry', title: '삼각비',
      formulas: ['sin θ = 반대변 ÷ 빗변', 'cos θ = 이웃변 ÷ 빗변', 'tan θ = 반대변 ÷ 이웃변', 'sin²θ + cos²θ = 1'],
      note: '같은 예각에 대해 세 비율은 변의 길이와 무관하게 일정하다.'
    },
    {
      n: 22, domain: 'Geometry and Trigonometry', title: '부채꼴의 호와 넓이',
      formulas: ['(라디안 θ) 호의 길이 = rθ', '부채꼴 넓이 = ½ r²θ'],
      note: '중심각이 2π(라디안)이면 호의 길이는 원주 2πr, 넓이는 원의 넓이 πr²이 된다.'
    },
    {
      n: 23, domain: 'Geometry and Trigonometry', title: '입체도형의 부피와 겉넓이',
      formulas: ['직육면체: V = lwh', '원기둥: V = πr²h', '원뿔: V = ⅓πr²h', '구: V = 4/3 πr³', '구의 겉넓이 = 4πr²'],
      note: '밑넓이 × 높이가 기본이고, 뾰족한 도형(원뿔·각뿔)은 같은 밑넓이·높이의 기둥 부피의 ⅓이다.'
    },
    {
      n: 24, domain: 'Geometry and Trigonometry', title: '좌표평면의 거리와 중점',
      formulas: ['거리 = √((x₂ − x₁)² + (y₂ − y₁)²)', '중점 = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)'],
      note: '거리는 피타고라스 정리를 좌표에 적용한 식이고, 중점은 두 좌표의 평균이다.'
    }
  ];

  function byDomain() {
    return DOMAINS.map(function (d) {
      return { domain: d, entries: ENTRIES.filter(function (e) { return e.domain === d; }) };
    });
  }

  root.VXReference = {
    SOURCE_NOTE: SOURCE_NOTE,
    DOMAINS: DOMAINS,
    ENTRIES: ENTRIES,
    byDomain: byDomain
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

if (typeof module === 'object' && module.exports) module.exports = (typeof globalThis!=='undefined'?globalThis:this).VXReference;
