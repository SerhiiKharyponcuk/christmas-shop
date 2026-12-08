# Christmas Shop

Невеликий навчальний проєкт на React, Vite і React Router.

## Запуск

Відкрий папку проєкту в терміналі. Встанови залежності та запусти сайт.

```bash
npm install
npm run dev
```

Перейди за адресою `Local`, яку покаже Vite в терміналі.

## Як усе влаштовано

- `App.jsx` задає маршрути `/` і `/products`.
- `Layout.jsx` містить `Header`, `Footer` і `Outlet`. `Link` веде на іншу сторінку, а `NavLink` підсвічує активний пункт меню.
- `products.js` містить масив із 10 товарами. `ProductCard.jsx` показує одну картку.
- `Products.jsx` читає пошук із параметра `q` через `useSearchParams`. Сторінку з результатами можна відкрити за посиланням, наприклад `/products?q=Catan`.
- `Snow.jsx` додає сніжинки. Їхнє падіння описане в `style.css`.
