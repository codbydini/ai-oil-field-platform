# 🛢️ AI Global Oil Field Optimization Platform

**AI-ге негізделген жаһандық мұнай кені барлау және оңтайландыру платформасы**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python)](https://python.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)

---

## 📋 Жоба Туралы

Бұл платформа спутник суреттері, геологиялық деректер және жер сенсорлары арқылы мұнай бай аймақтарды AI көмегімен анықтайды. Мұнай компаниялары мен инженерлерге барлау, бұрғылау шешімдері және өндірісті оңтайландыруда көмек береді.

## 🗂️ Жоба Құрылымы

```
oil_field_platform/
├── backend/          ← Python FastAPI + AI/ML модульдері
│   ├── main.py
│   ├── routers/      ← REST API маршруттары
│   ├── services/     ← AI, спутник, сенсор сервистері
│   └── data/         ← Demo деректер
└── frontend/         ← React (Vite) дашборд
    └── src/
        ├── pages/    ← 11 модуль беті
        └── components/
```

## 🚀 Іске Қосу

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

Браузерде ашыңыз: **http://localhost:5173**

---

## 📊 Жүйе Модульдері

| Модуль | Сипаттама |
|--------|-----------|
| 🛰️ Спутник Талдауы | Sentinel-2 + Landsat-9 суреттерін өңдеу |
| 🗺️ Геологиялық Талдау | AI GeoNet-v2.1 геологиялық үлгі анықтауы |
| 📡 Жер Сканері | Тікелей магниттік, газ, сейсмик сенсорлар |
| 🔥 Ықтималдық Картасы | Жаһандық мұнай ықтималдық жылу картасы |
| ⚙️ Кен Оңтайландыру | AI тиімділік талдауы және ұсынымдар |
| 🎯 Ұңғыма Ұсынымдары | Оңтайлы бұрғылау орындарын анықтау |
| 🩺 Ақаулық Диагностика | Қысым, су, өндіріс мәселелерін анықтау |
| 📈 Өндіріс Болжамы | ARIMA + DCA 24 айлық болжам |
| 💰 Экономикалық Талдау | ROI, NPV, IRR, тәуекел бағалауы |
| 📊 Тікелей Бақылау | Нақты уақыттағы ұңғыма телеметриясы |

## 🛠️ Технологиялар

- **Frontend:** React 18, Vite, Leaflet.js, Recharts, Vanilla CSS
- **Backend:** Python, FastAPI, NumPy, Scikit-learn
- **Карта:** CartoDB Dark tiles + Leaflet CircleMarkers
- **Тіл:** Қазақ тілі 🇰🇿

## 👨‍💻 Автор

**codbydini** — Ғылыми жұмыс жобасы, 2026
