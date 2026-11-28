# 🎄 Merry Christmas & The Holy Nativity — One-Page Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

성탄의 진정한 의미인 **예수님의 탄생(The Holy Nativity)**과 따뜻한 겨울 밤의 감성을 담은 **인터랙티브 1페이지(One-Page) 크리스마스 웹사이트**입니다.  
별도의 프레임워크나 외부 오디오/이미지 서버 의존성 없이 순수 **HTML5, CSS3, Vanilla JavaScript, SVG, Web Audio API**만으로 구현되었습니다.

<p align="center">
  <img src="assets/images/nativity_scene.svg" alt="베들레헴의 별빛 아래 마구간의 아기 예수님과 동방 박사들의 경배" width="100%">
</p>

---

## ✨ 주요 기능

### 1. 🌟 예수님의 탄생 & 동방 박사들 (`The Holy Nativity`)
* 베들레헴의 거대한 별빛이 비추는 마구간과 아기 예수님, 성가족(마리아·요셉), 그리고 별을 따라 사막을 건너온 동방 박사들의 여정을 고해상도 벡터 SVG 일러스트로 표현했습니다.
* 파노라마 메인 일러스트와 함께 **마구간의 기적**, **동방 박사들의 여정** 듀얼 스토리 카드 및 성경 말씀(누가복음 2:11, 2:14)을 제공합니다.

### 2. ❄️ 인터랙티브 눈송이 & 겨울 밤하늘
* **Canvas 2D** 기반의 눈송이 파티클 시스템이 화면 전체에 부드럽게 내리며, 마우스 움직임에 따라 바람 방향이 자연스럽게 반응합니다.
* 밤하늘의 오로라 글로우, 반짝이는 크리스마스 전구 라인(Lightrope), 하늘을 가로지르는 산타 썰매 애니메이션이 어우러집니다.

### 3. 🎵 Web Audio API 오르골 캐롤 BGM & 종소리
* 외부 `.mp3` 파일 없이 브라우저 내장 **Web Audio API** 신디사이저로 *"Jingle Bells"* 멜로디를 오르골 음색으로 직접 합성해 연주합니다. (상단 `BGM ON/OFF` 토글)
* 트리의 별, 선물 상자, 카드 벨 버튼을 누르면 맑은 종소리(Chime SFX)가 울립니다.

### 4. ⏳ 실시간 크리스마스 D-Day 카운트다운
* 다가오는 12월 25일 00:00:00까지 남은 **일(DAYS), 시간(HOURS), 분(MINUTES), 초(SECONDS)**를 실시간으로 계산합니다.
* 성탄절 당일에는 축하 메시지로 자동 전환됩니다.

### 5. 🎁 매직 선물 상자 (Magic Gift Box)
* 선물 상자를 클릭하면 상자가 흔들리며 뚜껑이 열리고, **Canvas 폭죽(Confetti)**과 함께 산타의 따뜻한 포춘 메시지 및 행운의 아이템 카드가 등장합니다.

### 6. 🎄 소원 트리 & 방명록 (Christmas Wish Tree)
* 닉네임과 소원, 오너먼트 색상(골드·레드·에메랄드·실버)을 선택해 등록하면 크리스마스 트리에 반짝이는 장식이 추가됩니다.
* 작성한 소원은 브라우저 `localStorage`에 자동 저장되어 새로고침 후에도 유지됩니다.

### 7. 💌 크리스마스 축하 카드 제작기 (Festive Card Maker)
* 보내는 이, 받는 이, 메시지, 3가지 카드 테마(밤하늘·크림슨 레드·포레스트 그린)를 선택하면 실시간 미리보기에 반영됩니다.
* **[메시지 복사하기]** 버튼으로 완성된 인사말을 클립보드에 간편하게 복사할 수 있습니다.

---

## 📁 프로젝트 구조

```text
my-github/
├── index.html                   # 원페이지 메인 마크업
├── style.css                    # 글래스모피즘, 애니메이션 및 반응형 스타일
├── script.js                    # 눈송이/폭죽 캔버스, 오디오 엔진, 인터랙션 로직
├── assets/
│   └── images/
│       ├── nativity_scene.svg   # 마구간 & 동방 박사 통합 파노라마 일러스트
│       ├── manger_scene.svg     # 마구간과 아기 예수님 일러스트
│       └── wise_men.svg         # 동방 박사들의 여정 일러스트
├── .gitignore
└── README.md
```

---

## 🚀 실행 방법

1. **브라우저에서 바로 열기**
   * `index.html` 파일을 더블 클릭하거나 Chrome, Edge 등 웹 브라우저로 드래그하여 실행합니다.

2. **로컬 서버로 실행하기 (선택 사항)**
   ```bash
   # Python 3 사용 시
   python -m http.server 8080
   ```
   실행 후 브라우저에서 `http://localhost:8080`으로 접속합니다.

---

## 🛠️ 기술 스택

* **Frontend**: HTML5, CSS3 (Glassmorphism, CSS Keyframes, Flexbox/Grid, Responsive Design), Vanilla JavaScript (ES6+)
* **Graphics**: HTML5 Canvas API (Snowfall & Confetti), Inline/External Vector SVG
* **Audio**: Web Audio API (Oscillator & Gain Envelope Synthesizer)
* **Storage**: Browser `localStorage`

---

> *"지극히 높은 곳에서는 하나님께 영광이요 땅에서는 하나님이 기뻐하신 사람들 중에 평화로다" — 누가복음 2:14*
