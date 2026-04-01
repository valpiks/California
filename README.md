# CALIFORNIA

Fullstack интернет-магазин техники на `Next.js 16`, `React 19`, `Prisma`, `PostgreSQL` и `MinIO`.

Проект включает публичную витрину, каталог, корзину, личный кабинет пользователя и административную панель для управления товарами, категориями, отзывами, заказами и сообщениями с формы обратной связи.

## Возможности

- главная страница с промо-секциями и витриной товаров;
- каталог с фильтрацией, поиском, сортировкой и пагинацией;
- корзина для гостя и авторизованного пользователя;
- регистрация и вход с JWT в `httpOnly` cookie;
- личный кабинет с заказами, адресами и способами оплаты;
- форма отзывов и страница обратной связи;
- административная панель с разделами:
  - дашборд;
  - товары;
  - категории;
  - отзывы;
  - сообщения;
  - пользователи;
  - заказы;
  - аналитика;
- загрузка изображений товаров в `MinIO`;
- защита приватных и административных маршрутов через [`proxy.ts`](./proxy.ts).

## Стек

- `Next.js 16.2.1` + App Router
- `React 19.2.4`
- `TypeScript`
- `Tailwind CSS`
- `Prisma` + `@prisma/adapter-pg`
- `PostgreSQL`
- `MinIO`
- `jsonwebtoken`
- `bcryptjs`

Рекомендуемая версия `Node.js` для локального запуска и Docker-сборки: `22+`.

## Структура проекта

```text
.
├── app/                         # роуты приложения и API
│   ├── (auth)/                  # страницы входа и регистрации
│   ├── admin/                   # административная панель
│   ├── api/                     # route handlers
│   │   ├── admin/               # закрытые admin API
│   │   ├── auth/                # login/register/me/logout
│   │   ├── profile/             # API личного кабинета
│   │   └── storage/             # проксирование файлов из MinIO
│   ├── about/
│   ├── cart/
│   ├── catalog/
│   ├── contact-us/
│   ├── profile/
│   └── reviews/
├── components/                  # UI-компоненты по доменам
│   ├── Admin/
│   ├── Auth/
│   ├── Cart/
│   ├── Catalog/
│   ├── Home/
│   ├── Profile/
│   ├── layout/
│   └── ui/
├── generated/prisma/            # сгенерированный Prisma Client
├── lib/                         # утилиты, API-клиенты, auth, Prisma, MinIO
│   ├── api/
│   ├── cart/
│   ├── storage/
│   ├── types/
│   ├── utils/
│   └── validation/
├── prisma/
│   ├── migrations/             # SQL-миграции
│   └── schema.prisma           # схема БД
├── providers/                   # React providers
├── public/                      # статические ресурсы
├── docker-compose.yml           # локальные Postgres и MinIO
├── proxy.ts                     # авторизация и разграничение доступа
└── seed.ts                      # наполнение базы тестовыми данными
```

## Основные маршруты

### Пользовательские страницы

- `/` - главная
- `/catalog` - каталог товаров
- `/cart` - корзина
- `/about` - о компании
- `/contact-us` - форма обратной связи
- `/reviews` - отзывы
- `/login` и `/register` - авторизация
- `/profile` - личный кабинет

### Админка

- `/admin/dashboard`
- `/admin/products`
- `/admin/categories`
- `/admin/reviews`
- `/admin/contact-messages`
- `/admin/users`
- `/admin/orders`
- `/admin/analytics`

## Переменные окружения

Создай файл `.env` в корне проекта на основе [`.env.base`](./.env.base). Для старта можно просто скопировать шаблон и при необходимости поменять секреты:

```bash
cp .env.base .env
```

Что используется:

- `NODE_ENV` - режим локального запуска приложения;
- `DOCKER_NODE_ENV` - режим запуска приложения внутри контейнера;
- `COOKIE_SECURE` - включает secure-cookie; для локального `http://localhost` должен быть `false`, иначе логин в браузере не сохранится;
- `APP_PORT` - внешний порт приложения;
- `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_PORT` - настройки PostgreSQL для Docker;
- `DATABASE_URL` - подключение к PostgreSQL;
- `DOCKER_DATABASE_URL` - строка подключения к PostgreSQL из контейнера `app`;
- `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD`, `MINIO_API_PORT`, `MINIO_CONSOLE_PORT` - настройки MinIO для Docker;
- `MINIO_ENDPOINT` - адрес MinIO API для локального запуска;
- `DOCKER_MINIO_ENDPOINT` - адрес MinIO API внутри Docker-сети;
- `MINIO_ACCESS_KEY` и `MINIO_SECRET_KEY` - доступ к объектному хранилищу для приложения;
- `MINIO_BUCKET_NAME` - bucket для изображений товаров;
- `JWT_SECRET` - подпись JWT-токенов.

## Как запустить проект

### 1. Установить зависимости

```bash
npm install
```

### 2. Поднять инфраструктуру

Проект ожидает локальные `PostgreSQL` и `MinIO`. Самый простой способ:

```bash
docker compose up -d
```

После запуска будут доступны:

- `PostgreSQL` на `localhost:5432`
- `MinIO API` на `http://localhost:9000`
- `MinIO Console` на `http://localhost:9001`

Если хочешь поднять сразу весь стек, включая само Next.js-приложение, используй:

```bash
docker compose up --build
```

В таком режиме приложение будет доступно на `http://localhost:3000`, а внутри сети Docker оно подключится к `postgres` и `minio` автоматически.
Все значения для `docker-compose` подхватываются из `.env`.

### 3. Применить миграции Prisma

```bash
npx prisma migrate deploy
```

Если нужно обновить Prisma Client вручную:

```bash
npx prisma generate
```

### 4. Заполнить базу тестовыми данными

```bash
npm run seed
```

Сид создает:

- администратора;
- категории;
- товары;
- отзывы;
- адрес и способ оплаты для администратора.

Администратор создается с email `admin@example.com`. Пароль в сидере записан в виде хеша в [`seed.ts`](./seed.ts), поэтому для предсказуемого входа удобнее заранее заменить его на свой или обновить пароль в базе после заполнения.

### 5. Запустить dev-сервер

```bash
npm run dev
```

Приложение будет доступно по адресу `http://localhost:3000`.

## Команды

```bash
npm run dev      # локальная разработка
npm run build    # production build
npm run start    # запуск production-сборки
npm run lint     # проверка ESLint
npm run seed     # наполнение БД тестовыми данными
```

## Как устроены данные

Ключевые модели описаны в [`prisma/schema.prisma`](./prisma/schema.prisma):

- `User`
- `Category`
- `Product`
- `Review`
- `Cart`
- `GuestCartItem`
- `Order` и `OrderItem`
- `Address`
- `PaymentMethod`
- `ContactMessage`

## Архитектурные заметки

- App Router используется и для страниц, и для `route.ts` API.
- Клиентская авторизация идет через `/api/auth/*`, а общая серверная логика авторизации вынесена в [`lib/auth-service.ts`](./lib/auth-service.ts).
- Авторизация работает через JWT в cookie `token`.
- Роли `USER` и `ADMIN` проверяются в [`lib/auth.ts`](./lib/auth.ts) и [`proxy.ts`](./proxy.ts).
- Prisma подключается через кастомный адаптер `@prisma/adapter-pg`.
- Изображения товаров хранятся в MinIO, а наружу отдаются через `/api/storage/*`.
- Для гостевой корзины используется отдельная модель `GuestCartItem` и cookie `guestCartId`.

## Полезно при разработке

- Если база пустая, сначала подними `docker compose`, и только потом запускай миграции.
- Если меняешь `schema.prisma`, для локальной разработки удобнее использовать `npx prisma migrate dev`.
- Если не загружаются изображения, проверь `MINIO_*` переменные и доступность `http://localhost:9000`.
- Если не пускает в закрытые разделы, проверь `JWT_SECRET`, cookie `token` и логику в [`proxy.ts`](./proxy.ts).
