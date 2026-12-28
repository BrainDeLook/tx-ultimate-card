<div align="center">

# TX Ultimate Card

**Подсветка, звук и уведомления SONOFF TX Ultimate в Home Assistant**

[![Установить через HACS](https://img.shields.io/badge/HACS-Установить_карточку-03A9F4?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BrainDeLook&repository=tx-ultimate-card&category=plugin)

[Выпуски](https://github.com/BrainDeLook/tx-ultimate-card/releases) · [Прошивка и установщик](https://github.com/BrainDeLook/tx-ultimate-esphome) · [Руководство](https://github.com/BrainDeLook/tx-ultimate-esphome/blob/main/docs/CARD.md)

</div>

Выбери комнату в верхней части карточки. Настрой каждый из 28 светодиодов, собери анимацию с предпросмотром или создай сценарий, который озвучит событие и подсветит контур. Для всех выключателей достаточно одной карточки.

<p align="center">
<img width="32%" src="docs/leds.png" alt="Настройка подсветки">
<img width="32%" src="docs/studio.png" alt="Студия анимаций">
<img width="32%" src="docs/notices.png" alt="Уведомления">
</p>

## Установка через HACS

[![Установить через HACS](https://img.shields.io/badge/HACS-Установить_карточку-03A9F4?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BrainDeLook&repository=tx-ultimate-card&category=plugin)

Нужны установленный HACS и панель с [совместимой прошивкой](https://github.com/BrainDeLook/tx-ultimate-esphome), добавленная в HA через ESPHome. Для штатной прошивки eWeLink карточка не подходит.

1. Нажми кнопку выше, выбери свой Home Assistant и подтверди добавление **TX Ultimate Card**. Если ссылка не открылась, используй способ ниже.
2. Нажми **Скачать** и выбери последний стабильный выпуск карточки. Обнови страницу браузера.
3. Открой панель управления → **Редактировать → Добавить карточку → Вручную** и вставь

```yaml
type: custom:tx-ultimate-card
```

<details>
<summary>Добавить репозиторий вручную в HACS</summary>

Открой **HACS → ⋮ → Пользовательские репозитории**. Вставь адрес

```text
https://github.com/BrainDeLook/tx-ultimate-card
```

Выбери тип **Панель управления / Dashboard** (в прежних версиях — Lovelace или Plugin). Добавь репозиторий, найди **TX Ultimate Card** в HACS и нажми **Скачать**. В основном каталоге HACS проект пока не зарегистрирован.

</details>

## Обновление и переход с ручной установки

**Если модуль уже был установлен вручную**, сохрани JSON через «Ещё → Резервная копия». Запиши старый адрес ресурса для отката. После скачивания через HACS убери из ресурсов старую ссылку `/local/...tx-ultimate...js` и оставь один модуль HACS. Саму карточку с панели управления удалять не нужно. Перезагрузи страницу целиком.

В режиме управления ресурсами через интерфейс HACS обычно подключает модуль сам. Если ресурса нет или используется YAML, добавь этот адрес как JavaScript-модуль один раз.

```yaml
url: /hacsfiles/tx-ultimate-card/tx-ultimate-card.js
type: module
```

Для последующих обновлений открой доступное обновление **TX Ultimate Card** в HA или HACS и подтверди установку. Перезагрузи страницу. Версия видна в «Ещё → Состояние выключателя». Прошивка ESP32 обновляется отдельно. HACS не управляет реле и не перепрошивает панель.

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

Исходный модуль находится в `dist/tx-ultimate-card.js`. Сборщик не нужен. Для проверки запусти `node --check dist/tx-ultimate-card.js` и `node --test tests/*.test.mjs`. При выпуске измени cardVersion, проверь HACS и создай тег вида `v17.1.0`. GitHub Actions прикрепит к выпуску только JS-модуль.
