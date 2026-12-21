/* 나두 이탈리아 여행: 쇼핑 이탈리아어 — 단어·표현 데이터 (단일 목록)
 * learned: true  = 14일 수업에서 배운 표현(70개) 또는 단어장에서 "(배운 단어)"로 표시된 것 → 게임에 "배운 단어 ⭐" 표시
 * inVocab: true  = 단어장 "이탈리아어 명사·동사 단어장"에 들어 있는 단어
 * say: 음성(mp3) 파일 이름에 쓰는 키. 음성 문장은 audio 필드.
 */
(function (g) {
  'use strict';
  // 슈퍼마켓 진열대 물건
  var ITEMS = [
    { id: 'mela', it: 'la mela', say: 'la mela', pron: '라 멜라', ko: '사과', emoji: '🍎', learned: false, inVocab: true },
    { id: 'pera', it: 'la pera', say: 'la pera', pron: '라 뻬라', ko: '배', emoji: '🍐', learned: false, inVocab: false },
    { id: 'uva', it: "l'uva", say: "l'uva", pron: '루바', ko: '포도', emoji: '🍇', learned: false, inVocab: false },
    { id: 'banana', it: 'la banana', say: 'la banana', pron: '라 바나나', ko: '바나나', emoji: '🍌', learned: false, inVocab: true },
    { id: 'arancia', it: "l'arancia", say: "l'arancia", pron: '라란차', ko: '오렌지', emoji: '🍊', learned: false, inVocab: false },
    { id: 'pomodoro', it: 'il pomodoro', say: 'il pomodoro', pron: '일 뽀모도로', ko: '토마토', emoji: '🍅', learned: false, inVocab: true },
    { id: 'pane', it: 'il pane', say: 'il pane', pron: '일 빠네', ko: '빵', emoji: '🍞', learned: false, inVocab: true },
    { id: 'latte', it: 'il latte', say: 'il latte', pron: '일 랏떼', ko: '우유', emoji: '🥛', learned: false, inVocab: true },
    { id: 'formaggio', it: 'il formaggio', say: 'il formaggio', pron: '일 포르맞조', ko: '치즈', emoji: '🧀', learned: false, inVocab: true },
    { id: 'acqua', it: "l'acqua", say: "l'acqua", pron: '락꾸아', ko: '물', emoji: '💧', learned: false, inVocab: true },
    { id: 'uovo', it: "l'uovo", say: "l'uovo", pron: '루오보', ko: '달걀', emoji: '🥚', learned: false, inVocab: true },
    { id: 'pasta', it: 'la pasta', say: 'la pasta', pron: '라 빠스따', ko: '파스타', emoji: '🍝', learned: false, inVocab: true },
    { id: 'gelato', it: 'il gelato', say: 'il gelato', pron: '일 젤라또', ko: '아이스크림', emoji: '🍨', learned: true, inVocab: true },
    { id: 'pesce', it: 'il pesce', say: 'il pesce', pron: '일 뻬셰', ko: '생선', emoji: '🐟', learned: false, inVocab: true },
    { id: 'insalata', it: "l'insalata", say: "l'insalata", pron: '린살라따', ko: '샐러드(채소)', emoji: '🥬', learned: false, inVocab: true },
    { id: 'limone', it: 'il limone', say: 'il limone', pron: '일 리모네', ko: '레몬', emoji: '🍋', learned: false, inVocab: false }
  ];

  // 슈퍼마켓 장보기 목록 미션
  var LISTS = [
    { id: 'list1', audio: 'Vorrei un chilo di mele.', it: 'Vorrei un chilo di mele.', pron: '보레이 운 낄로 디 멜레', ko: '사과 1킬로 주세요.', need: { mela: 1 }, learned: true },
    { id: 'list2', audio: 'Vorrei due banane e il latte.', it: 'Vorrei due banane e il latte.', pron: '보레이 두에 바나네 에 일 랏떼', ko: '바나나 두 개랑 우유 주세요.', need: { banana: 2, latte: 1 }, learned: true },
    { id: 'list3', audio: 'Vorrei il pane, il formaggio e tre pomodori.', it: 'Vorrei il pane, il formaggio e tre pomodori.', pron: '보레이 일 빠네, 일 포르맞조 에 뜨레 뽀모도리', ko: '빵, 치즈, 토마토 세 개 주세요.', need: { pane: 1, formaggio: 1, pomodoro: 3 }, learned: true },
    { id: 'list4', audio: "Vorrei l'uva e una pera, per favore.", it: "Vorrei l'uva e una pera, per favore.", pron: '보레이 루바 에 우나 뻬라, 뻬르 파보레', ko: '포도랑 배 하나 부탁해요.', need: { uva: 1, pera: 1 }, learned: true }
  ];

  // 숫자 (계산대)
  var NUMBERS = [
    { id: 'n1', n: 1, it: 'uno', pron: '우노', ko: '1', learned: false },
    { id: 'n2', n: 2, it: 'due', pron: '두에', ko: '2', learned: false },
    { id: 'n3', n: 3, it: 'tre', pron: '뜨레', ko: '3', learned: false },
    { id: 'n4', n: 4, it: 'quattro', pron: '꽈뜨로', ko: '4', learned: false },
    { id: 'n5', n: 5, it: 'cinque', pron: '칭꾸에', ko: '5', learned: false },
    { id: 'n6', n: 6, it: 'sei', pron: '세이', ko: '6', learned: false },
    { id: 'n7', n: 7, it: 'sette', pron: '셋떼', ko: '7', learned: false },
    { id: 'n8', n: 8, it: 'otto', pron: '옷또', ko: '8', learned: false },
    { id: 'n9', n: 9, it: 'nove', pron: '노베', ko: '9', learned: false },
    { id: 'n10', n: 10, it: 'dieci', pron: '디에치', ko: '10', learned: false },
    { id: 'n11', n: 11, it: 'undici', pron: '운디치', ko: '11', learned: false },
    { id: 'n12', n: 12, it: 'dodici', pron: '도디치', ko: '12', learned: false },
    { id: 'n15', n: 15, it: 'quindici', pron: '뀐디치', ko: '15', learned: false },
    { id: 'n20', n: 20, it: 'venti', pron: '벤띠', ko: '20', learned: false }
  ];

  // 계산대 문제: 점원이 말하는 금액
  var PRICES = [
    { id: 'p3', total: 3, audio: 'Sono tre euro.', it: 'Sono tre euro.', pron: '소노 뜨레 에우로', ko: '3유로예요.', learned: true },
    { id: 'p7', total: 7, audio: 'Sono sette euro.', it: 'Sono sette euro.', pron: '소노 셋떼 에우로', ko: '7유로예요.', learned: true },
    { id: 'p12', total: 12, audio: 'Sono dodici euro.', it: 'Sono dodici euro.', pron: '소노 도디치 에우로', ko: '12유로예요.', learned: true },
    { id: 'p15', total: 15, audio: 'Sono quindici euro, grazie.', it: 'Sono quindici euro, grazie.', pron: '소노 뀐디치 에우로, 그라치에', ko: '15유로예요, 감사합니다.', learned: true }
  ];

  // 카페 메뉴
  var DRINKS = [
    { id: 'caffe', it: 'il caffè', say: 'un caffè', pron: '일 까페', ko: '에스프레소 커피', emoji: '☕', learned: false, inVocab: true },
    { id: 'cappuccino', it: 'il cappuccino', say: 'un cappuccino', pron: '일 깝뿌치노', ko: '카푸치노', emoji: '🥛', learned: false, inVocab: true },
    { id: 'cornetto', it: 'il cornetto', say: 'un cornetto', pron: '일 꼬르넷또', ko: '크루아상(이탈리아식)', emoji: '🥐', learned: false, inVocab: true },
    { id: 'frizzante', it: "l'acqua frizzante", say: "un'acqua frizzante", pron: '락꾸아 프리짠떼', ko: '탄산수', emoji: '🫧', learned: false, inVocab: false },
    { id: 'spremuta', it: "la spremuta d'arancia", say: "una spremuta d'arancia", pron: '라 스쁘레무따 다란차', ko: '오렌지 생주스', emoji: '🍊', learned: false, inVocab: true },
    { id: 'te', it: 'il tè', say: 'un tè', pron: '일 떼', ko: '차', emoji: '🍵', learned: false, inVocab: true },
    { id: 'succo', it: 'il succo', say: 'un succo', pron: '일 숙꼬', ko: '주스', emoji: '🧃', learned: false, inVocab: true },
    { id: 'gelato', it: 'il gelato', say: 'un gelato', pron: '일 젤라또', ko: '아이스크림', emoji: '🍨', learned: true, inVocab: true },
    { id: 'panino', it: 'il panino', say: 'un panino', pron: '일 빠니노', ko: '샌드위치(파니니)', emoji: '🥪', learned: false, inVocab: true },
    { id: 'tiramisu', it: 'il tiramisù', say: 'un tiramisù', pron: '일 띠라미수', ko: '티라미수', emoji: '🍰', learned: false, inVocab: true }
  ];

  // 표현 (대화·인사). place: super / bar / both
  var PHRASES = [
    { id: 'buongiorno', it: 'Buongiorno!', pron: '부온조르노', ko: '안녕하세요! (아침·낮 인사)', learned: true, place: 'both' },
    { id: 'buonasera', it: 'Buonasera!', pron: '부오나세라', ko: '안녕하세요! (저녁 인사)', learned: true, place: 'both' },
    { id: 'ciao', it: 'Ciao!', pron: '차오', ko: '안녕! (친한 사이)', learned: true, place: 'both' },
    { id: 'grazie', it: 'Grazie!', pron: '그라치에', ko: '고마워요!', learned: true, place: 'both' },
    { id: 'graziemille', it: 'Grazie mille!', pron: '그라치에 밀레', ko: '정말 고마워요!', learned: true, place: 'both' },
    { id: 'prego', it: 'Prego!', pron: '쁘레고', ko: '천만에요! / 어서 오세요!', learned: true, place: 'both' },
    { id: 'perfavore', it: 'per favore', pron: '뻬르 파보레', ko: '부탁해요, ~해 주세요', learned: true, place: 'both' },
    { id: 'quantocosta', it: 'Quanto costa?', pron: '꽌또 꼬스따?', ko: '얼마예요?', learned: true, place: 'both' },
    { id: 'vorrei', it: 'Vorrei...', pron: '보레이', ko: '~ 주세요 (공손하게 부탁)', learned: true, place: 'both' },
    { id: 'vabene', it: 'Va bene.', pron: '바 베네', ko: '좋아요, 알겠어요.', learned: true, place: 'both' },
    { id: 'miscus', it: 'Mi scusi!', pron: '미 스꾸지', ko: '실례합니다!', learned: true, place: 'both' },
    { id: 'noncapisco', it: 'Non capisco.', pron: '논 까삐스꼬', ko: '이해가 안 돼요.', learned: true, place: 'both' },
    { id: 'piano', it: 'Più piano, per favore.', pron: '삐우 삐아노, 뻬르 파보레', ko: '좀 더 천천히 말해 주세요.', learned: true, place: 'bar' },
    { id: 'hosete', it: 'Ho sete.', pron: '오 세테', ko: '목말라요.', learned: true, place: 'bar' },
    { id: 'hofame', it: 'Ho fame.', pron: '오 파메', ko: '배고파요.', learned: true, place: 'bar' },
    { id: 'chebuono', it: 'Che buono!', pron: '케 부오노!', ko: '맛있다!', learned: true, place: 'bar' },
    { id: 'buonanotte', it: 'Buonanotte!', pron: '부오나노떼', ko: '잘 자요!', learned: true, place: 'both' },
    { id: 'arrivederci', it: 'Arrivederci!', pron: '아리베데르치', ko: '안녕히 가세요! (다시 만나요)', learned: false, place: 'both' },
    { id: 'buonagiornata', it: 'Buona giornata!', pron: '부오나 조르나따', ko: '좋은 하루 보내세요!', learned: false, place: 'both' },
    { id: 'ilconto', it: 'Il conto, per favore.', pron: '일 꼰또, 뻬르 파보레', ko: '계산서 주세요.', learned: false, place: 'bar' },
    { id: 'cosadesidera', it: 'Che cosa desidera?', pron: '케 꼬자 데지데라?', ko: '무엇을 드릴까요?', learned: false, place: 'bar' },
    { id: 'altrobasta', it: 'Altro?', pron: '알뜨로?', ko: '더 필요하세요?', learned: false, place: 'bar' },
    { id: 'basta', it: 'Basta così, grazie.', pron: '바스따 꼬지, 그라치에', ko: '이만하면 됐어요, 고마워요.', learned: true, place: 'bar' },
    { id: 'pagocarta', it: 'Posso pagare con la carta?', pron: '뽀쏘 빠가레 꼰 라 까르따?', ko: '카드로 계산해도 될까요?', learned: false, place: 'super' },
    { id: 'contanti', it: 'i contanti', pron: '이 꼰딴띠', ko: '현금', learned: false, place: 'super' },
    { id: 'scontrino', it: 'lo scontrino', pron: '로 스꼰뜨리노', ko: '영수증', learned: false, place: 'super' },
    { id: 'euro', it: "l'euro", pron: '레우로', ko: '유로', learned: false, place: 'super' },
    { id: 'chilo', it: 'un chilo di...', pron: '운 낄로 디', ko: '~ 1킬로', learned: false, place: 'super' },
    { id: 'supermercato', it: 'il supermercato', pron: '일 수뻬르메르까또', ko: '슈퍼마켓', learned: false, place: 'super' },
    { id: 'bar', it: 'il bar', pron: '일 바르', ko: '카페 (이탈리아에선 커피 마시는 곳)', learned: false, place: 'bar' },
    { id: 'soldi', it: 'i soldi', pron: '이 솔디', ko: '돈', learned: false, place: 'super' }
  ];

  g.IT_DATA = { ITEMS: ITEMS, LISTS: LISTS, NUMBERS: NUMBERS, PRICES: PRICES, DRINKS: DRINKS, PHRASES: PHRASES };
})(window);
