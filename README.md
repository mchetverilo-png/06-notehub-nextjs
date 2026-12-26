# 06-notehub-nextjs

NoteHub, перенесений на Next.js (App Router). Є головна сторінка, список нотаток з пошуком і пагінацією та сторінка однієї нотатки. Перші дані завантажуються на сервері через prefetch у TanStack Query, далі працює клієнт

Використав Next.js, TypeScript, TanStack Query, axios, Formik + Yup, React Paginate, use-debounce

## Запуск

1. `npm install`
2. створити файл `.env` і додати туди `NEXT_PUBLIC_NOTEHUB_TOKEN=токен`
3. `npm run dev`
