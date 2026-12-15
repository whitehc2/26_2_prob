# 확률과 통계(2학기) 수업

2026학년도 2학기 확률과 통계 수업 안내 페이지입니다.
학습활동, 2학기 마무리 활동, 비상 옥수수, 학습지 자료, 1·2차 수행평가, 문의사항을 한 화면에서 볼 수 있습니다.

## 파일 구조

```
index.html              메인 페이지 (안내 문구, 수행평가 표 등 본문)
assets/
├─ css/style.css        디자인 (패널 색은 .p1 ~ .p6)
├─ js/activities.js     학습활동 목록 (큐알코드는 링크로 자동 생성)
├─ js/main.js           화면 동작 + 학습지 목록(F)
├─ pdf/                 port01.pdf ~ port15.pdf, port-all.pdf
└─ img/                 옥수수 포스터 (가로 / 세로)
```

## 자주 하는 수정

- **학습활동 추가:** `assets/js/activities.js`에 한 줄 추가
- **학습지 추가:** PDF를 `assets/pdf/`에 올리고 `assets/js/main.js`의 `F` 목록에 한 줄 추가
- **안내 문구·일정 변경:** `index.html`에서 해당 부분 수정

수정 후 `main` 브랜치에 반영하면 1~2분 뒤 GitHub Pages 주소에 적용됩니다.
