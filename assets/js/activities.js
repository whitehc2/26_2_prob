/*
  학습활동 목록
  ─────────────────────────────────────────────
  활동을 추가하려면 아래 형식으로 한 줄을 넣으세요. 큐알코드는 링크로 자동으로 만들어집니다.
    {u:'Ⅱ', g:'', t:'활동 이름', l:'활동 링크'},

  u  : 단원 탭 ('Ⅰ' 경우의 수, 'Ⅱ' 확률, 'Ⅲ' 통계)
  g  : 단원 안의 소제목 (없으면 '')
  t  : 카드에 보이는 활동 이름
  l  : '활동 열기' 버튼 링크
  qv : (선택) 큐알코드에 넣을 링크가 l과 다를 때만
  x  : (선택) 결과 스프레드시트 링크 — 넣으면 큐알 대신 결과 확인 카드로 보입니다
*/
window.ACT = [
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'순열과 조합', l:'https://script.google.com/macros/s/AKfycby60nCF5-8EklaQRajQIRUDOGqC7kgBjorCYknO4-N_AOXXQigpb7GKWyjJbCYKjhA/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'순열과 중복순열', l:'https://script.google.com/macros/s/AKfycby2BTBUy7tRdNCldyJmddfJHWcunnZ-3VL9TYJysRMOvI290JjO9UCLcrwHbx2JebI/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'같은 것이 있는 순열', l:'https://script.google.com/macros/s/AKfycbzDalb2kXLP9cTNtWFpave4xrPlifOTOrKHrA4f3DPQXAl6hNaqFcV2I-0vnvhgE7AA/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'최단 거리 경로의 수', l:'https://script.google.com/macros/s/AKfycbyf431xRtFnlpIIKFZwLRPJcgPzO_sqQIFbYf9StQU_oDg6I_AQL8iPH2guTteVCvZ-/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'중복조합(함께하기)', l:'https://script.google.com/macros/s/AKfycbw5YdNlfcjJOpFz3XDd-s-pmec8msxhKgOTvVD-FBnwrswIbUfYqyBISDqw5pRIe6E/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'중복조합(예제 1)_p.20', l:'https://script.google.com/macros/s/AKfycbzf2WL4c7EUX5udETaQZm00LyyFFe0R8R9gJ4RNJo41jnch27lNKdX0v4HOL6mlfgE/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'중복조합(예제 2)_p.21', l:'https://script.google.com/macros/s/AKfycbzSYjhm8tkmo10Xm_k8kRJsi8igjVX9Rvegx6Hr9jY483xunVGDTJzwAIH8_JDoobSL/exec'},
  {u:'Ⅰ', g:'경우의 수(순열, 조합, 중복순열, 같은 것이 있는 순열, 중복조합)', t:'함수의 개수와 순열과 조합', l:'https://script.google.com/macros/s/AKfycbxOTKiu6BnPceCw6LGRoUOZ0RJSsR4F202-tKruRJN62TYTDd0VRtdrMwQ5x-ZhuQ/exec'},
  {u:'Ⅰ', g:'이항정리 (이항정리, 파스칼의 삼각형)', t:'이항정리', l:'https://script.google.com/macros/s/AKfycbzAY7_syUcOHv3MUqKoZGewaW0rx7XpixZLT5nIG_PedwbLr0BdlA-Pd2oJlKuEhrfe/exec'},
  {u:'Ⅰ', g:'이항정리 (이항정리, 파스칼의 삼각형)', t:'이항계수 계산', l:'https://script.google.com/macros/s/AKfycbw8DFsiraa7jns4bFOuTQnm7yIyzhDl1svYTbaSRAioHCjBo07lTX8nWOYpGY3RskFZ/exec'},
  {u:'Ⅰ', g:'이항정리 (이항정리, 파스칼의 삼각형)', t:'파스칼의 삼각형', l:'https://script.google.com/macros/s/AKfycbypjtwxeTbTAJLggr4K-7aeVH3sxgqyzA4oS_FYTMYt9nrjBXxE1y_tTrLYlo3MObs/exec'},

  {u:'Ⅱ', g:'', t:'확률', l:'https://script.google.com/macros/s/AKfycbz19-FOwvyZLN1w9vHC_QLuwuap1JAhFXRntQd8CJUpZOWe1yDlBugyMrmfCpvq-SM/exec'},
  {u:'Ⅱ', g:'', t:'확률의 덧셈정리', l:'https://script.google.com/macros/s/AKfycbyyGhHHq8pAuh3wp2gg7z63vONRSfYqNRAbdafgG99bdJtDb0SW5t-ml72_VnckLCe8/exec'},
  {u:'Ⅱ', g:'', t:'여사건의 확률', l:'https://script.google.com/macros/s/AKfycbxA1MY6Gqd6Km-dpZmHaYtlE_wvVR7JtDyItlPB4vsovXkVtx3sayMrHoBVbolA3zY/exec'},
  {u:'Ⅱ', g:'', t:'바꿀래? 말래?', l:'https://script.google.com/macros/s/AKfycbzX1esi6NmlgCp22xnr25WxEvx2uuGsR1n4FckQdHbVVnq7CEE32VfElILEZPzEecTA/exec'},
  {u:'Ⅱ', g:'', t:'결과 확인', l:'https://script.google.com/macros/s/AKfycbzX1esi6NmlgCp22xnr25WxEvx2uuGsR1n4FckQdHbVVnq7CEE32VfElILEZPzEecTA/exec?page=results', x:'https://docs.google.com/spreadsheets/d/1xzZB2gV2K8Vks7UibepgGsluavAqd-zd9d1pCMfNwZ0/edit?gid=0#gid=0'},
  {u:'Ⅱ', g:'', t:'조건부 확률, 곱셈정리', l:'https://script.google.com/macros/s/AKfycbyIoQj--j4isFQ8IQj9A1OAKcpLKNmctOCDAUrl4kd4mRWrhrBo-2JQkW-pzmYup3Nq/exec'},
  {u:'Ⅱ', g:'', t:'확률의 곱셈정리', l:'https://script.google.com/macros/s/AKfycbyqNAohPnDlSB22q90myPQHVLLJtE-VOhAvHakX6sNhh9S5R16wjx3IMXrE8YHsuF8/exec'},
  {u:'Ⅱ', g:'', t:'조건부 확률과 곱셈정리', l:'https://script.google.com/macros/s/AKfycbwSUh1V-E4p8qUpNMdc6c1YmdnjjkQOhL0eHbeDurjzwrqD6VJrpfmEvGkSYL8eYlY/exec'},
  {u:'Ⅱ', g:'', t:'사건의 독립과 종속', l:'https://script.google.com/macros/s/AKfycbyDiLgMMSQCgaI0N9rCltm7OCXjwKas9M0D246WKXXtY6x52K3QZQruva4JhHXuzDo/exec'},

  {u:'Ⅲ', g:'', t:'확률변수와 확률분포', l:'https://script.google.com/macros/s/AKfycbxCAlaZ9ZEfVsSrpYCzdfHZEnm8_1BSm7MN2JFgpZIHL_3_ulPx8RxGzudz7v1_67lR/exec', qv:'https://script.google.com/macros/s/AKfycbxCAlaZ9ZEfVsSrpYCzdfHZEnm8_1BSm7MN2JFgpZIHL_3_ulPx8RxGzudz7v1_67lR/exec?mode=class'},
  {u:'Ⅲ', g:'', t:'이산확률변수 기댓값과 표준편차', l:'https://script.google.com/macros/s/AKfycbxneY1MJYOUtLtcoXc5Jr3qnhlk5pfar9_Mwk8T49PwV0ot4YJTEZEb_9LCLMwyYIvM/exec'},
  {u:'Ⅲ', g:'', t:'이항분포', l:'https://script.google.com/macros/s/AKfycbyQ0h29dhFb06Rw_ojwh5SEn1zoni79ahiLV1dmL5DfvYKaZuUMXo0bIldQtL57sSk/exec'},
  {u:'Ⅲ', g:'', t:'정규분포', l:'https://script.google.com/macros/s/AKfycbyKuAsKDazFgsuyESjqKQ_KFiGylV4W9MXvpv0m3HYxKdfU3cKRswlnVbbnyDkynQE/exec?mode=class'}
];
