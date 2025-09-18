# React Users List

Цей проект — простий додаток на **React** з **Vite**, який відображає список користувачів, отриманих з API.

## Опис

- Використовується **функціональний компонент з useState та useEffect** для завантаження даних.
- Компонент **StatefulComponent** відповідає за отримання даних і рендер списку.
- Компонент **StatelessComponent** відображає користувачів у вигляді **Bootstrap-карток**.
- Дані користувачів отримуються з [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users).

## Технології

- React + TypeScript
- Vite
- Bootstrap 5
- Fetch API

## Структура проекту

```bash
my-react-app/
├── src/
│   ├── components/
│   │   ├── StatefulComponent.tsx
│   │   ├── StatelessComponent.tsx
│   │
│   ├── types/
│   │   └── User.interface.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
├── README.md
└── ...
```
