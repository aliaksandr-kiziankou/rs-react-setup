# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Выбор роутера

- **Did:** Выбран React Router; реализация маршрутов ещё не начата.
- **Options considered:** React Router и TanStack Router; сравнение вложенных маршрутов, параметров и query-параметров, модели загрузки данных, стоимости изучения и сочетания с будущим выбором библиотек. Указано чтение `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** React Router — приложение не очень разветвлённое, маршрутов немного; по мнению студента, этот вариант проще для понимания.
- **Concepts explained:** Обсудили критерии сравнения роутеров; отдельные концепции не разбирали.
- **TODO:** Выбрать data или declarative mode для React Router.

## 2026-12-19 — Режим React Router

- **Did:** Выбран Data Mode; настройка роутера и загрузчиков ещё не начата.
- **Options considered:** Declarative mode с `BrowserRouter` и компонентными маршрутами; Data Mode с `createBrowserRouter`, загрузчиками и route actions. Критерии: размер приложения, место обработки загрузки/ошибок, тестируемость. Указано чтение `docs/router.md` → Getting Started, BrowserRouter и RouterProvider.
- **Decision & justification:** Data Mode — по мнению студента, в нём есть инструменты для организации приложения, включая обработку ошибок API, `loader` и `useLoaderData`.
- **Concepts explained:** В Data Mode можно описывать загрузчики данных рядом с конфигурацией маршрутов и получать загруженные данные в route-компоненте.
- **TODO:** Выбрать схему URL для страницы, выбранного персонажа и поиска.

## 2026-12-19 — Схема URL

- **Did:** Выбрана схема с `page` и `search` в query-параметрах и ID персонажа в path-параметре; код маршрутов ещё не написан.
- **Options considered:** Query-параметры для страницы и поиска с ID в пути (`/characters?page=2&search=rick` → `/characters/42?page=2&search=rick`) либо страница и ID в пути с поиском в query (`/characters/2?search=rick` → `/characters/2/42?search=rick`). Критерии: ссылки, история назад/вперёд, соответствие URL видимому состоянию. Указано чтение `docs/router.md` → Basic Routing / Hooks.
- **Decision & justification:** Первый вариант — по словам студента, страница является состоянием списка, а не частью иерархии маршрута; при смене страницы меняется query-параметр, а не путь URL.
- **Concepts explained:** Query-параметры и path-параметры позволяют отражать разные части состояния в URL.
- **TODO:** Набросать дерево маршрутов и распределение загрузки/ошибок между layout, списком и деталями.

## 2026-12-19 — План маршрутов и загрузки данных

- **Did:** Предложена структура с redirect на каталог, `CharactersLayout` со списком и `Outlet`, отдельными loader’ами списка/деталей, страницами About и 404, route errors и закрытием деталей с сохранением query-параметров. Реализация не начата.
- **Options considered:** Студент представил один архитектурный вариант; сравнение альтернатив дерева маршрутов и расположения error boundary ещё не проводили. Требования: `Outlet`, загрузка списка и детали по URL, loading/error UI, About и 404.
- **Decision & justification:** Студент предлагает два loader’а: список получает `page`/`search` из URL, детали — `characterId` из params. Состояние списка будет определяться URL, а не локальным React state.
- **Concepts explained:** `useNavigation()` даёт состояние перехода роутера; `useRouteError()` читает ошибку, пойманную route error boundary.
- **TODO:** Уточнить сброс страницы при поиске, поведение прямого `/characters` без `page`, синтаксис path-параметра и место отображения detail pending UI.

## 2026-12-19 — Нормализация URL и detail pending UI

- **Did:** Определено поведение URL: отсутствующий или некорректный `page` перенаправляется на первую страницу; поиск устанавливает `page=1`; detail loader берёт `characterId` из params; закрытие деталей сохраняет query-параметры. Выбран `Suspense` + `Await` для локального индикатора деталей. Код ещё не написан.
- **Options considered:** Для pending UI рассмотрены индикатор от `useNavigation()` в постоянном layout и `Suspense` + `Await` внутри деталей. Критерий: где должен отображаться индикатор во время загрузки. Указано чтение разделов Data Loading / Pending UI React Router.
- **Decision & justification:** Студент выбрал `Suspense` + `Await`, чтобы индикатор находился непосредственно внутри компонента деталей. Также решил нормализовать отсутствующий/некорректный `page` через loader и сбрасывать страницу в `1` при новом поиске.
- **Concepts explained:** Чтобы route-компонент отрисовался до завершения запроса, loader может вернуть Promise как часть своих данных, а `Await` разрешает его внутри `Suspense`.
- **TODO:** Уточнить, что именно считается некорректным номером страницы и как при нормализации сохраняется `search`.

## 2026-12-19 — Проверка диапазона страницы

- **Did:** Подтверждено, что detail loader передаёт Promise внутри объекта данных для `Suspense` + `Await`. List loader отвечает за загрузку каталога и нормализацию URL: отсутствующая, некорректная или превышающая последнюю страницу `page` ведёт на первую страницу; остальные query-параметры, включая `search`, сохраняются.
- **Options considered:** Проверять только формат номера страницы либо также сравнивать его с последней страницей по данным API. Критерий: где доступна информация о последней странице. Студент отметил, что для проверки диапазона нужен API-запрос.
- **Decision & justification:** Использовать list loader и для запроса списка, и для нормализации URL, потому что без запроса к API нельзя проверить, превышает ли `page` последнюю страницу. Сохранять остальные query-параметры при перенаправлении.
- **Concepts explained:** `Suspense` + `Await` могут разрешать Promise, возвращённый как поле данных loader.
- **TODO:** Реализовать loader с проверкой диапазона `page` и сохранением query-параметров.

## 2026-12-19 — Версия React Router

- **Did:** Выбрана версия React Router 7.18.8; установка и настройка ещё не выполнены.
- **Options considered:** React Router 7.18.8, на которую ориентированы материалы задания, и React Router 8.5.5, отмеченная как latest в текущей официальной документации. Критерии: соответствие материалам курса и версия библиотечной документации.
- **Decision & justification:** React Router 7.18.8 — по словам студента, задание рассчитано на версию 7, поэтому использовать версию 8 незачем.
- **Concepts explained:** Data Mode доступен через `createBrowserRouter` и `RouterProvider`.
- **TODO:** Установить выбранную версию и начать настройку route tree.

## 2026-12-20 — Каркас маршрутизации

- **Did:** Установлен React Router 7.18.8; `main.tsx` подключает `RouterProvider`; добавлен route tree с root redirect, общим `Root`, вложенным каталогом и деталями, About и wildcard 404. `CharactersLayout` рендерит список и `Outlet`. Страницы пока заглушки.
- **Options considered:** Реализовать ранее выбранный Data Mode через `createBrowserRouter` / `RouterProvider` и вложенный layout с `Outlet`; альтернативу Declarative Mode не рассматривали повторно, так как выбор Data Mode уже записан.
- **Decision & justification:** Студент реализовал выбранную Data Mode схему. Список остаётся в `CharactersLayout`, а дочерний route деталей рендерится через `Outlet`.
- **Concepts explained:** RouterProvider подключает data router к React; вложенный маршрут рендерится в `Outlet` родительского layout.
- **TODO:** Подключить API к list loader и добавить detail loader, `errorElement`, About-навигацию и содержимое 404 со ссылкой назад.

## 2026-12-20 — Удаление неиспользуемых заглушек

- **Did:** Удалены неиспользуемые `CharactersPage.tsx` и `NotFoundPage.tsx`; заглушка About перемещена из `pages` в `components` и импортируется роутером.
- **Options considered:** Удалить отдельные незадействованные заглушки либо оставить и позже подключить; студент выбрал удаление как ненужных.
- **Decision & justification:** Удалить `CharactersPage` и `NotFoundPage` — студент считает их ненужными.
- **Concepts explained:** Неиспользуемые page-модули не участвуют в текущем route tree.
- **TODO:** Подключить list loader к API и добавить detail loader.

## 2026-12-20 — Динамический параметр деталей

- **Did:** Путь деталей изменён на динамический сегмент `:characterId`.
- **Options considered:** Литерал `characterId` или динамический route-параметр для ID выбранного персонажа.
- **Decision & justification:** Использовать `:characterId`, чтобы сегмент URL соответствовал ранее выбранному маршруту деталей по ID и мог быть прочитан через route params.
- **Concepts explained:** В route path двоеточие обозначает динамический параметр.
- **TODO:** Подключить list loader к API и добавить detail loader.

## 2026-12-21 — Подготовка query-параметров для списка

- **Did:** `charactersLoader` читает `page` и `search`; отсутствующий или синтаксически некорректный `page` нормализуется до `1` с redirect, сохраняя остальные query-параметры. `CharactersLayout` получает loader data через `useLoaderData` и передаёт `page/search` в `CharacterList`.
- **Options considered:** Использовать loader и URL как источник параметров либо хранить значения списка в локальном state. Реализован ранее выбранный URL-driven Data Mode подход.
- **Decision & justification:** Студент продолжил выбранную схему: loader читает query-параметры, а список получает их как props.
- **Concepts explained:** `useLoaderData<typeof charactersLoader>()` типизирует данные loader’а для route-компонента.
- **TODO:** Добавить API-запрос и проверку `page` относительно последней страницы; создать контролы поиска/пагинации со сбросом страницы; подключить detail loader и потребление `characterId`.
