/* v1.3 문항 데이터 — 전부 이 프로젝트를 위해 새로 쓴 자체 제작 문항.
 *
 * 저작권: 외부 기출·문제은행·유료 자료·상용 서비스 산출물을 넣지 않았다.
 *   화면에는 항상 `[샘플 문항 · 자체 제작]`으로 표기한다.
 *
 * 구조: stages = ['rw-m1','rw-m2','math-m1','math-m2'].
 *   m2 문항은 tier('hard'|'easy')별로 나뉘고, 모듈 1 결과로 lib/routing.js 가 배정한다.
 *   문항 번호(number)는 화면 표기용이며 공식 폼 번호가 아니다.
 */
(function (root) {
  'use strict';

  var TAG = '[샘플 문항 · 자체 제작]';

  var ITEMS = {
    'rw-m1': [
      {
        id: 'rw-m1-1', number: 1, type: 'mc', skill: 'information-and-ideas', difficulty: 'medium',
        answer: 'B',
        passage: 'A coastal town replaced its diesel ferry with a battery-electric one in 2023. The new ferry is quieter and produces no exhaust, and the electricity it uses costs about a third of what the diesel did. The harbor master notes, however, that the ferry must return to the dock to recharge every ninety minutes, so the schedule now includes two fewer crossings each day than before.',
        stem: 'Which choice best states the main idea of the text?',
        choices: [
          { k: 'A', t: 'The battery-electric ferry is quieter and cheaper to run than the diesel ferry it replaced.' },
          { k: 'B', t: 'The town\'s electric ferry lowers noise and fuel costs but needs frequent charging, which cuts daily crossings.' },
          { k: 'C', t: 'The harbor master opposed replacing the diesel ferry because of the new schedule.' },
          { k: 'D', t: 'Because electricity is cheaper than diesel, the town plans to buy more electric ferries.' }
        ],
        explanation: {
          steps: [
            '첫 문장은 교체 사실, 둘째 문장은 좋아진 점(조용함·배기가스 없음·전기료 1/3), 셋째 문장은 대가(90분마다 충전 → 하루 2회 감소)를 말합니다.',
            '주요 내용은 "좋아진 점"과 "그로 인한 제약"을 함께 덮어야 합니다. 한쪽만 말한 선택지는 부분 진술입니다.'
          ],
          whyWrong: { A: '좋아진 점만 말하고 충전 제약을 빼서 글의 절반만 덮습니다.', C: '지문은 항만 관리인이 반대했다고 말하지 않습니다(일정 사실만 전합니다).', D: '추가 구매 계획은 지문에 없는 추론입니다.' },
          evidence: 'so the schedule now includes two fewer crossings each day than before'
        }
      },
      {
        id: 'rw-m1-2', number: 2, type: 'mc', skill: 'craft-and-structure', difficulty: 'medium',
        answer: 'B',
        passage: 'The museum\'s new wing was designed to be ______: its galleries can be rearranged overnight, so a hall that holds sculpture in the spring may hold textiles by summer.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: [
          { k: 'A', t: 'permanent' },
          { k: 'B', t: 'adaptable' },
          { k: 'C', t: 'spacious' },
          { k: 'D', t: 'crowded' }
        ],
        explanation: {
          steps: [
            '콜론 뒤 문장이 앞 단어의 뜻을 설명합니다: 전시실을 밤사이 바꿀 수 있고, 봄의 조각품 홀이 여름에는 직물이 됩니다.',
            '따라서 "바뀔 수 있는"이라는 뜻의 단어가 필요합니다.'
          ],
          whyWrong: { A: 'permanent는 "영구적인"이라 뒤의 "밤사이 재배치"와 반대입니다.', C: 'spacious는 넓이를 말할 뿐 재배치와 관계없습니다.', D: 'crowded는 붐빔을 말하며 지문에 근거가 없습니다.' },
          evidence: 'its galleries can be rearranged overnight'
        }
      },
      {
        id: 'rw-m1-3', number: 3, type: 'mc', skill: 'expression-of-ideas', difficulty: 'medium',
        answer: 'A',
        passage: 'Most of the city\'s rain gardens are planted with native sedges and rushes. ______, these plants tolerate both long dry spells and sudden downpours, which is exactly the range a rain garden must handle.',
        stem: 'Which choice completes the text with the most logical transition?',
        choices: [
          { k: 'A', t: 'After all' },
          { k: 'B', t: 'In contrast' },
          { k: 'C', t: 'Meanwhile' },
          { k: 'D', t: 'For instance' }
        ],
        explanation: {
          steps: [
            '첫 문장은 "대부분 네이티브 사초·골풀을 심는다"는 사실, 둘째 문장은 "그 식물들이 마름과 폭우를 모두 견딘다"는 이유입니다.',
            '앞의 선택을 뒷받침하는 이유를 붙이는 연결어가 필요합니다: After all(결국 ~니까).'
          ],
          whyWrong: { B: 'In contrast는 대조인데 두 문장은 대조가 아니라 근거-주장 관계입니다.', C: 'Meanwhile은 시간적 동시성을 말합니다(시간 관계 없음).', D: 'For instance는 예시를 들 때 쓰지만 뒤 문장은 예시가 아니라 이유입니다.' },
          evidence: 'these plants tolerate both long dry spells and sudden downpours'
        }
      },
      {
        id: 'rw-m1-4', number: 4, type: 'mc', skill: 'standard-english', difficulty: 'medium',
        answer: 'B',
        passage: 'The collection of letters that the archive acquired last year ______ researchers a rare view of how the novelist revised her endings.',
        stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
        choices: [
          { k: 'A', t: 'offer' },
          { k: 'B', t: 'offers' },
          { k: 'C', t: 'have offered' },
          { k: 'D', t: 'offering' }
        ],
        explanation: {
          steps: [
            '주어는 The collection(단수)이고 of letters는 수식어입니다. 관계절 that ~ last year도 주어가 아닙니다.',
            '단수 주어 + 현재 시제 → offers. 수식어에 끌려 복수 동사를 고르지 않습니다.'
          ],
          whyWrong: { A: 'offer는 복수 주어형입니다.', C: 'have offered는 복수 주어형이며 시제도 어긋납니다.', D: 'offering은 동사 자리에 올 수 없어 문장이 성립하지 않습니다.' },
          evidence: 'The collection of letters'
        }
      }
    ],

    'rw-m2': [
      {
        id: 'rw-m2h-1', number: 1, type: 'mc', skill: 'information-and-ideas', difficulty: 'hard', tier: 'hard',
        answer: 'B',
        passage: 'In a study of 240 commuters, participants who cycled to work reported 12 percent fewer sick days than those who drove, even after the researchers adjusted for age and distance. The cyclists, however, were also more likely to work for employers that offered flexible hours, a benefit the authors could not control for. ______',
        stem: 'Which choice most logically completes the text?',
        choices: [
          { k: 'A', t: 'cycling guarantees fewer sick days for any commuter who takes it up.' },
          { k: 'B', t: 'part of the difference in sick days may reflect workplace flexibility rather than cycling alone.' },
          { k: 'C', t: 'flexible hours cause employees to begin cycling to work.' },
          { k: 'D', t: 'the researchers adjusted for every factor that could affect sick days.' }
        ],
        explanation: {
          steps: [
            '결과: 자전거 통근자가 운전자보다 병가가 12% 적음(나이·거리 보정).',
            '한계: 자전거 통근자는 유연근무가 가능한 직장에 다닐 확률이 더 높았고, 저자들은 이 변수를 통제하지 못했습니다.',
            '따라서 결론은 "차이의 일부는 유연근무에서 왔을 수 있다"입니다.'
          ],
          whyWrong: { A: 'guarantees는 보장 표현이며 관찰 연구가 뒷받침하지 않습니다.', C: '인과 방향을 뒤집었습니다(유연근무→자전거 통근은 지문에 없음).', D: '저자들이 통제하지 못한 변수를 명시했으므로 반대입니다.' },
          evidence: 'a benefit the authors could not control for'
        }
      },
      {
        id: 'rw-m2h-2', number: 2, type: 'mc', skill: 'craft-and-structure', difficulty: 'hard', tier: 'hard',
        answer: 'C',
        passage: 'Historians long described the 1886 strike as a spontaneous eruption. Recently, however, a cache of union ledgers has shown months of dues collected for a strike fund, along with letters arranging food deliveries to the mills. The strike, in other words, had a quiet architecture.',
        stem: 'Which choice best describes the function of the last sentence in the text?',
        choices: [
          { k: 'A', t: 'It concedes that the historians\' earlier account was partly correct.' },
          { k: 'B', t: 'It restates the historians\' original claim in different words.' },
          { k: 'C', t: 'It condenses the revision that the ledgers support, replacing the earlier description.' },
          { k: 'D', t: 'It introduces new evidence about the ledgers that the text had not mentioned.' }
        ],
        explanation: {
          steps: [
            '구조: (1) 오래된 설명 = "우발적 폭발" (2) however, 장부 증거 = 몇 달간 파업기금·식료품 배송 준비 (3) in other words, "조용한 구조가 있었다".',
            '마지막 문장은 새 정보가 아니라 앞의 증거가 뜻하는 바를 한 문장으로 압축한 재진술입니다.'
          ],
          whyWrong: { A: '수정된 설명을 받아들이는 문장이라 양보가 아닙니다.', B: '원래 주장("우발적")을 반복하는 것이 아니라 뒤집습니다.', D: '장부는 이미 둘째 문장에서 소개됐고, 마지막 문장은 새 증거를 더하지 않습니다.' },
          evidence: 'The strike, in other words, had a quiet architecture.'
        }
      },
      {
        id: 'rw-m2h-3', number: 3, type: 'mc', skill: 'standard-english', difficulty: 'hard', tier: 'hard',
        answer: 'A',
        passage: 'The lab\'s prototype, ______ took three years to build, now runs on a fraction of the power that the original design required.',
        stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
        choices: [
          { k: 'A', t: 'which' },
          { k: 'B', t: 'that' },
          { k: 'C', t: 'it' },
          { k: 'D', t: 'they' }
        ],
        explanation: {
          steps: [
            '쉼표로 둘러싸인 절은 추가 설명(비제한적 관계절)입니다. 비제한적 관계절에서는 which를 씁니다.',
            'that은 제한적 관계절에 쓰고, it/they를 넣으면 두 문장이 접속사 없이 이어져 오류가 됩니다.'
          ],
          whyWrong: { B: 'that은 쉼표 뒤 비제한적 관계절에 쓰지 않습니다.', C: 'it을 넣으면 "The prototype, it took..."로 주어가 중복됩니다.', D: 'they는 단수 prototype과 수일치가 맞지 않습니다.' },
          evidence: 'The lab\'s prototype, ______ took three years'
        }
      },
      {
        id: 'rw-m2e-1', number: 1, type: 'mc', skill: 'information-and-ideas', difficulty: 'easy', tier: 'easy',
        answer: 'B',
        passage: 'The town library lends out more than books. Patrons can borrow a telescope for a week, a sewing machine for two days, or a set of gardening tools for the weekend. The program began with a single cake pan.',
        stem: 'According to the text, which item can patrons borrow for two days?',
        choices: [
          { k: 'A', t: 'a telescope' },
          { k: 'B', t: 'a sewing machine' },
          { k: 'C', t: 'a set of gardening tools' },
          { k: 'D', t: 'a cake pan' }
        ],
        explanation: {
          steps: ['둘째 문장에서 대여 기간을 하나씩 표시했습니다: 망원경 1주, 재봉틀 2일, 정원 도구 주말.', '2일은 재봉틀입니다.'],
          whyWrong: { A: '망원경은 1주입니다.', C: '정원 도구는 주말입니다.', D: '케이크 팬은 프로그램 시작 소재로만 나옵니다.' },
          evidence: 'a sewing machine for two days'
        }
      },
      {
        id: 'rw-m2e-2', number: 2, type: 'mc', skill: 'craft-and-structure', difficulty: 'easy', tier: 'easy',
        answer: 'A',
        passage: 'The recipe is ______: it calls for only flour, water, salt, and yeast.',
        stem: 'Which choice completes the text with the most logical and precise word or phrase?',
        choices: [
          { k: 'A', t: 'simple' },
          { k: 'B', t: 'costly' },
          { k: 'C', t: 'unusual' },
          { k: 'D', t: 'sweet' }
        ],
        explanation: {
          steps: ['콜론 뒤에 재료가 네 가지뿐이라고 설명합니다.', '재료가 적다 = simple(간단한)입니다.'],
          whyWrong: { B: '재료 가격은 지문에 없습니다.', C: '밀가루·물·소금·효모는 흔한 재료라 unusual과 반대입니다.', D: '단맛 여부는 지문에 없습니다.' },
          evidence: 'it calls for only flour, water, salt, and yeast'
        }
      },
      {
        id: 'rw-m2e-3', number: 3, type: 'mc', skill: 'standard-english', difficulty: 'easy', tier: 'easy',
        answer: 'C',
        passage: 'Last summer, the team ______ the bridge in only six weeks.',
        stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
        choices: [
          { k: 'A', t: 'repair' },
          { k: 'B', t: 'repairs' },
          { k: 'C', t: 'repaired' },
          { k: 'D', t: 'will repair' }
        ],
        explanation: {
          steps: ['Last summer는 과거를 가리키는 시간 표현입니다.', '과거 시제 repaired가 맞습니다.'],
          whyWrong: { A: '현재 시제라 Last summer와 충돌합니다.', B: '현재 시제(3인칭 단수)라 시간 표현과 충돌합니다.', D: '미래 시제라 과거 시간 표현과 충돌합니다.' },
          evidence: 'Last summer'
        }
      }
    ],

    'math-m1': [
      {
        id: 'math-m1-1', number: 1, type: 'spr', skill: 'algebra', difficulty: 'easy',
        answer: '5', graphHint: '3*(2x-4)',
        stem: '3(2x − 4) = 18\n\nWhat is the value of x?',
        note: '주관식(student-produced response). 답은 숫자로 입력한다.',
        explanation: {
          steps: ['양변을 3으로 나누면 2x − 4 = 6.', '2x = 10이므로 x = 5.'],
          whyWrong: { '': '괄호를 먼저 풀지 않고 3을 18에만 적용하면 x = 5가 아닌 값이 나옵니다.' }
        }
      },
      {
        id: 'math-m1-2', number: 2, type: 'mc', skill: 'advanced-math', difficulty: 'medium',
        answer: 'A', graphHint: 'x^2-6x+5',
        stem: 'The function f is defined by f(x) = x² − 6x + 5. What is the minimum value of f(x)?',
        choices: [
          { k: 'A', t: '−4' },
          { k: 'B', t: '0' },
          { k: 'C', t: '1' },
          { k: 'D', t: '5' }
        ],
        explanation: {
          steps: ['이차함수의 최솟값은 꼭짓점에서 나옵니다: x = −b/(2a) = 6/2 = 3.', 'f(3) = 9 − 18 + 5 = −4.'],
          whyWrong: { B: 'f(1) = f(5) = 0인 x절편 값을 최솟값으로 혼동한 경우입니다. 최솟값은 꼭짓점의 y값입니다.', C: '꼭짓점형 (x − 3)² − 4를 만든 뒤 상수 5를 한 번 더 더해 − 4 + 5 = 1로 계산한 경우입니다. 완전제곱식으로 바꿀 때 이미 상수항까지 정리되어 − 4가 남습니다.', D: 'x = 0을 대입한 y절편 f(0) = 5입니다. 꼭짓점의 값 f(3) = − 4와 혼동한 값입니다.' }
        }
      },
      {
        id: 'math-m1-3', number: 3, type: 'mc', skill: 'problem-solving-data', difficulty: 'medium',
        answer: 'C',
        stem: 'A jacket\'s price is reduced by 20%, and then the reduced price is reduced by 25%. The final price is what percent of the original price?',
        choices: [
          { k: 'A', t: '45%' },
          { k: 'B', t: '55%' },
          { k: 'C', t: '60%' },
          { k: 'D', t: '50%' }
        ],
        explanation: {
          steps: ['두 할인은 곱해집니다: 0.80 × 0.75 = 0.60.', '따라서 원가의 60%입니다.'],
          whyWrong: { A: '두 할인율을 더한 20 + 25 = 45를 "남은 비율"로 그대로 쓴 값입니다. 할인은 더해지지 않고 곱해집니다.', B: '100 − 20 − 25 = 55처럼 두 할인율을 원가에서 따로따로 빼서 더한 값입니다. 두 번째 할인은 원가가 아니라 이미 할인된 가격에 적용됩니다.', D: '0.80 × 0.75 = 0.60에서 두 할인이 겹치는 5%(0.20 × 0.25)까지 할인으로 더해 20 + 25 + 5 = 50을 뺀 값입니다(포함·배제 부호를 반대로 쓴 경우).' }
        }
      },
      {
        id: 'math-m1-4', number: 4, type: 'spr', skill: 'geometry-trig', difficulty: 'medium',
        answer: '10', graphHint: 'sqrt(36+64)',
        stem: 'In right triangle ABC, angle C = 90°, AC = 6, and BC = 8.\n\nWhat is the length of AB?',
        explanation: {
          steps: ['빗변은 AB입니다: AB² = 6² + 8² = 36 + 64 = 100.', 'AB = 10.'],
          whyWrong: { '': '6과 8을 그대로 더하면 14가 되지만, 빗변은 제곱의 합의 제곱근입니다.' }
        }
      }
    ],

    'math-m2': [
      {
        id: 'math-m2h-1', number: 1, type: 'mc', skill: 'algebra', difficulty: 'hard', tier: 'hard',
        answer: 'B', graphHint: '9x+5',
        stem: 'The equation 9x + 5 = a(x + b), where a and b are constants, has no solutions. Which of the following must be true?',
        choices: [
          { k: 'A', t: 'a = 9 and b = 5' },
          { k: 'B', t: 'a = 9 and b ≠ 5/9' },
          { k: 'C', t: 'a ≠ 9 and b = 5' },
          { k: 'D', t: 'a = 9 only' }
        ],
        explanation: {
          steps: ['우변을 펼치면 9x + 5 = ax + ab.', '해가 없으려면 x의 계수는 같고(a = 9) 상수항은 달라야 합니다(5 ≠ ab → b ≠ 5/9).'],
          whyWrong: { A: 'a = 9, b = 5이면 9x + 5 = 9x + 45가 되어 해가 없지만, 5 ≠ 45라 조건을 만족하는 한 예일 뿐 "반드시"는 아닙니다(b = 5/9이면 항등식).', C: 'a ≠ 9이면 해가 하나 존재합니다.', D: 'a = 9만으로는 b = 5/9인 경우(무수히 많은 해)를 배제하지 못합니다.' }
        }
      },
      {
        id: 'math-m2h-2', number: 2, type: 'spr', skill: 'advanced-math', difficulty: 'hard', tier: 'hard',
        answer: '1600', graphHint: '200*2^(x/6)',
        stem: 'A quantity doubles every 6 hours. At the start of an experiment the quantity is 200.\n\nWhat is the quantity after 18 hours?',
        explanation: {
          steps: ['18시간은 6시간의 3배이므로 세 번 배가됩니다.', '200 × 2³ = 200 × 8 = 1600.'],
          whyWrong: { '': '18을 6으로 나누지 않고 200 × 2 × 18처럼 계산하면 다른 값이 나옵니다.' }
        }
      },
      {
        id: 'math-m2h-3', number: 3, type: 'mc', skill: 'geometry-trig', difficulty: 'hard', tier: 'hard',
        answer: 'A', graphHint: '(x-4)^2-9',
        stem: 'In the xy-plane, the equation (x − 4)² + (y + 3)² = 9 defines a circle. Point P has coordinates (7, −3) and lies on the circle. If PQ is a diameter of the circle, what are the coordinates of point Q?',
        choices: [
          { k: 'A', t: '(1, −3)' },
          { k: 'B', t: '(4, 0)' },
          { k: 'C', t: '(4, −3)' },
          { k: 'D', t: '(4, −6)' }
        ],
        explanation: {
          steps: ['원의 중심은 (4, −3), 반지름은 3입니다.', '지름의 양 끝은 중심에 대해 대칭이므로 Q = 2×(4, −3) − (7, −3) = (1, −3).'],
          whyWrong: { B: '중심에서 위로 3만큼 간 점으로, 대칭점이 아닙니다.', C: '중심 좌표입니다.', D: '중심에서 아래로 3만큼 간 점입니다.' }
        }
      },
      {
        id: 'math-m2e-1', number: 1, type: 'mc', skill: 'algebra', difficulty: 'easy', tier: 'easy',
        answer: 'B', graphHint: '2x+3',
        stem: 'If 2x + 3 = 11, what is the value of x?',
        choices: [
          { k: 'A', t: '3' },
          { k: 'B', t: '4' },
          { k: 'C', t: '7' },
          { k: 'D', t: '8' }
        ],
        explanation: {
          steps: ['양변에서 3을 빼면 2x = 8.', '2로 나누면 x = 4.'],
          whyWrong: { A: '2x = 8까지 구한 뒤 2로 나누지 않고 11 − 8 = 3으로 계산한 경우입니다(원래 식의 11에서 남은 값을 빼는 오류).', C: '3을 넘길 때 부호를 바꾸지 않아 2x = 11 + 3 = 14로 만든 뒤 2로 나눈 값입니다.', D: '2x = 8에서 양변을 2로 나누는 마지막 단계를 빠뜨리고 8을 그대로 x로 답한 값입니다.' }
        }
      },
      {
        id: 'math-m2e-2', number: 2, type: 'mc', skill: 'problem-solving-data', difficulty: 'easy', tier: 'easy',
        answer: 'B',
        stem: 'A recipe uses 3 cups of flour to make 12 cookies. At this rate, how many cups of flour are needed to make 20 cookies?',
        choices: [
          { k: 'A', t: '4' },
          { k: 'B', t: '5' },
          { k: 'C', t: '6' },
          { k: 'D', t: '8' }
        ],
        explanation: {
          steps: ['비례식: 3/12 = x/20.', 'x = 3 × 20 ÷ 12 = 5.'],
          whyWrong: { A: '12 ÷ 3 = 4처럼 비율을 거꾸로 세운 값입니다(1컵당 쿠키 4개). 쿠키 1개당 필요한 컵 수는 3 ÷ 12 = 0.25입니다.', C: '3 ÷ 12 = 0.25를 0.3으로 어림해 20 × 0.3 = 6으로 계산한 값입니다.', D: '20 − 12 = 8처럼 쿠키 수의 차이를 컵 수로 그대로 옮긴 값입니다.' }
        }
      },
      {
        id: 'math-m2e-3', number: 3, type: 'spr', skill: 'geometry-trig', difficulty: 'easy', tier: 'easy',
        answer: '28', graphHint: '7*4',
        stem: 'A rectangle has a length of 7 and a width of 4.\n\nWhat is the area of the rectangle?',
        explanation: {
          steps: ['직사각형의 넓이 = 길이 × 너비.', '7 × 4 = 28.'],
          whyWrong: { '': '둘레(2×(7+4)=22)와 넓이를 혼동하면 다른 값이 나옵니다.' }
        }
      }
    ]
  };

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

  // tier가 없으면 모듈 1 문항, 있으면 해당 난도 모듈 2 문항.
  function itemsFor(key, tier) {
    var list = ITEMS[key] || [];
    if (!tier) return list.slice();
    return list.filter(function (it) { return it.tier === tier; });
  }

  // 모듈 2 판정은 phase의 홀짝으로만 한다. rw-m2(2), math-m2(4) 모두 모듈 2다.
  // (v1.4 결함: 화면 코드가 phase === 2 만 검사해 math-m2가 난도 필터를 못 타고 6문항을 보여 줬다.)
  function isSecondModule(key) {
    return stage(key).phase % 2 === 0;
  }

  // 화면에 띄울 문항 목록. 모듈 2는 배정 난도(tiers[section]) 문항만, 모듈 1은 전체 문항.
  function displayItems(key, tiers) {
    var st = stage(key);
    if (!isSecondModule(key)) return itemsFor(key);
    var tier = (tiers && tiers[st.section]) || 'easy';
    return itemsFor(key, tier);
  }

  // 화면·채점에 넘기는 최소 필드(정답 키는 채점 호출 때만 쓴다).
  function scoringItems(key, tier) {
    return itemsFor(key, tier).map(function (it) {
      return { id: it.id, number: it.number, type: it.type, answer: it.answer, skill: it.skill };
    });
  }

  // 근거 문장의 위치를 지문에서 런타임에 계산한다(하드코딩 오프셋 오류 방지).
  function evidenceOffset(item) {
    if (!item || !item.explanation || !item.explanation.evidence) return null;
    if (!item.passage) return null;
    var start = item.passage.indexOf(item.explanation.evidence);
    if (start < 0) return null;
    return { start: start, end: start + item.explanation.evidence.length };
  }

  function allItems() {
    var out = [];
    Object.keys(ITEMS).forEach(function (k) {
      ITEMS[k].forEach(function (it) { out.push(it); });
    });
    return out;
  }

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
