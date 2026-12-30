<div align="center">

# TX Ultimate Card

**Жесты, подсветка, звук и уведомления SONOFF TX Ultimate в Home Assistant**

[![Открыть TX Ultimate Card в Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=BrainDeLook&repository=tx-ultimate-card&category=plugin)

[Выпуски](https://github.com/BrainDeLook/tx-ultimate-card/releases) · [Прошивка и установщик](https://github.com/BrainDeLook/tx-ultimate-esphome) · [Руководство](https://github.com/BrainDeLook/tx-ultimate-esphome/blob/main/docs/CARD.md)

</div>

Выбери комнату в верхней части карточки. Настрой каждый из 28 светодиодов, собери анимацию с предпросмотром или создай сценарий, который озвучит событие и подсветит контур. Для всех выключателей достаточно одной карточки.

<p align="center">
<img width="32%" src="docs/leds.png" alt="Настройка подсветки">
<img width="32%" src="docs/studio.png" alt="Студия анимаций">
<img width="32%" src="docs/notices.png" alt="Уведомления">
</p>

## Жесты в 17.3.0

Для обычного и двойного касания, удержания и свайпов в обе стороны можно выбрать разные действия. Например, касание переключает реле, двойное касание запускает сцену, а свайпы меняют яркость люстры. На прошивке 17.3.0 все назначения опциональны. При первом запуске любое касание сразу переключает реле.

[Как настроить жесты и вернуть управление реле](docs/GESTURES.md)

## Установка через Marketplace

В [Home Assistant 2026.11 и новее](https://www.home-assistant.io/blog/2026/11/04/release-202611/) Marketplace уже встроен. Для установки нужны права администратора. Сначала добавь панель с [совместимой прошивкой](https://github.com/BrainDeLook/tx-ultimate-esphome) через интеграцию ESPHome. Штатная прошивка eWeLink не поддерживается.

1. Нажми кнопку выше или открой **Настройки → Marketplace → Добавить по ссылке** и вставь адрес репозитория карточки.

   ```text
   https://github.com/BrainDeLook/tx-ultimate-card
   ```

2. Если потребуется тип, выбери **Панель управления / Dashboard**. Установи **TX Ultimate Card** и обнови страницу. Это пользовательский репозиторий, для первого добавления нужна ссылка.
3. Открой панель управления → **Редактировать → Добавить карточку → Вручную** и вставь

```yaml
type: custom:tx-ultimate-card
```

## Обновление и переход с ручной установки

**Если модуль уже был установлен вручную**, сохрани JSON через «Ещё → Резервная копия» и запиши адрес старого ресурса. После установки через Marketplace открой «Настройки → Панели управления → ⋮ → Ресурсы». Удали только старую ссылку `/local/...tx-ultimate...js`. Оставь один ресурс из Marketplace. Удалять карточку с панели управления не нужно.

Marketplace подключает модуль автоматически. Если ресурсы управляются через YAML, добавь модуль один раз в список `lovelace.resources`.

```yaml
- url: /hacsfiles/tx-ultimate-card/tx-ultimate-card.js
  type: module
```

При выходе новой версии открой **Настройки → Обновления → TX Ultimate Card**, подтверди обновление и перезагрузи страницу целиком. Версия видна в «Ещё → Состояние выключателя». Обновление карточки не меняет прошивку или настройки ESP32.

<details>
<summary>Home Assistant до 2026.11 с установленным HACS</summary>

[Открой карточку в HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=BrainDeLook&repository=tx-ultimate-card&category=plugin) или добавь тот же адрес в «HACS → ⋮ → Пользовательские репозитории» с типом Dashboard. Нажми «Скачать». Если карточка уже установлена через HACS, при переходе на Marketplace повторно добавлять её не нужно.

</details>

<details>
<summary>Перенос библиотек из ранней персональной сборки V17</summary>

Только если у тебя раньше была папка `/media/tx-xxxxxx` и библиотека по короткому идентификатору, укажи шесть последних символов MAC нужного выключателя в кавычках. Пример для панели с окончанием AB1234

```yaml
type: custom:tx-ultimate-card
legacy_panel: "ab1234"
```

Для выбранной панели карточка продолжит читать старые ключи библиотек, уведомления и медиафайлы. Остальные панели используют полный MAC. Для стандартного публичного выпуска RC2 этот параметр не нужен.

</details>

## Первые настройки

- **Библиотека звуков** использует каталог `/media/tx-ultimate`. Создай его в хранилище медиа HA.
- **Синтез речи** по умолчанию использует `tts.google_translate_ru_com`. Для своей службы добавь `voice: tts.my_voice` в YAML карточки.
- **Новый выключатель** появится после добавления в ESPHome. Обнови список кнопкой рядом с именем панели.
- **Резервная копия** доступна в «Ещё». Сохрани её перед переходом с ручной версии.

## Для разработчиков

Исходный модуль находится в `dist/tx-ultimate-card.js`. Сборщик не нужен. Для проверки запусти `node --check dist/tx-ultimate-card.js` и `node --test tests/*.test.mjs`. При выпуске измени cardVersion, проверь формат Marketplace и создай тег вида `v17.3.0`. GitHub Actions прикрепит к выпуску только JS-модуль.

## Лицензия

Код карточки распространяется по [GNU GPL версии 3](LICENSE) (GPL-3.0-only).
