# React + FastAPI PyOD Health Anomaly Dashboard

프론트엔드(React/Vite)로 시각화하고, 백엔드(FastAPI)가 PyOD(ECOD+IForest)로 위험 스코어를 계산합니다.

## 실행 순서
1) **서버** 실행
```bash
cd server
uv venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

2) **웹** 실행 (다른 터미널)
```bash
cd web
npm install
npm run dev
```

3) 브라우저에서 http://127.0.0.1:5173 열기 → CSV 업로드 후 "분석" 클릭

## CSV 포맷
- header: timestamp,hr,temp,spo2
- 예: `2025-11-11 10:00:00,78,36.7,97.5`

## 커스터마이징
- 프론트 `App.tsx`에서 모델 스위치/임계값 k를 조절
- 백엔드 `/api/analyze`에서 알고리즘과 임계값 계산식을 교체 가능