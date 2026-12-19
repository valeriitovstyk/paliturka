# Ілюстрації, яких бракує

Теми «Акварельний Львів», «Гербарій» і «Книжкова аристократія» вже зверстані повністю. Деякі ілюстрації, які описані в брифі, поки не існують: у нас є лише макети клієнта, а з них можна вирізати тільки головну ілюстрацію й `papky / zhurnaly / dyplomy / dokumenty.webp`.

Кожна тема сама перевіряє, чи лежить файл на місці. Достатньо покласти файл із точною назвою в `public/illustrations/…` і запушити в `main`: він з'явиться на сайті без змін у коді. Поки файлу немає, секція має завершений вигляд без нього.

Загальні вимоги:
- формат WebP (якість 82–88); за бажання ще AVIF поруч;
- фон: для світлих тем це чистий світлий папір без тіней і рамок, бо зображення накладається на сторінку режимом multiply; для «аристократії» це темний фон, як у самій сцені;
- без людей, рук і котів;
- без тексту й логотипів у самій картинці (крім монограми «П» там, де вказано).

## «Що ми робимо»

Рядок має чотири пункти: папки для підшивки документації (`papky.webp`), папки для підшивки журналів (`zhurnaly.webp`), палітурка дипломів (`dyplomy.webp`), документи (`dokumenty.webp`). Пункт без картинки не показується.
У «Акварельному Львові», «Гербарії» й «Аристократії» всі чотири вирізані з макетів клієнта. У «Вечірній вітрині» (`evening/`) бракує двох папок:

| Файл | Розмір | Промпт (у стилі макета «Вечірня вітрина», олійна мальована манера, тепле світло) |
|---|---|---|
| `evening/papky.webp` | 660×386 | A sturdy hardcover binder folder for filing documents: burgundy cloth spine, a paper label on the cover, sheets inside, tied with a cream ribbon. |
| `evening/zhurnaly.webp` | 660×386 | An open ring binder holding several magazines, the top one with a painted Lviv view on its cover. |

## Акварельний Львів (`public/illustrations/watercolor/`)

| Файл | Розмір | Де | Промпт |
|---|---|---|---|
| `hero.webp` (заміна) | 2400×1460 (≈1.64:1) | Перший екран | Light watercolor and fine ink sketch of an old Lviv street corner: a small bookbindery with a striped red-and-white awning and a shop window showing a cast-iron book press and leather books; a red vintage tram on cobblestones, the Lviv City Hall tower in the distance, a street lamp, ivy and red geraniums, a bicycle by the wall, an open sketchbook with a pencil in the foreground. Loose wet-on-wet washes, sunny morning light, airy white paper showing through, soft unfinished edges that dissolve into the white paper. No people, no text. |
| `services/dyplomni.webp`, `services/tserkovni.webp`, `services/arkhiv.webp`, `services/papky.webp`, `services/zhurnaly.webp`, `services/perepustky.webp` | 480×360 | «Палітурні роботи», малий малюнок біля кожної послуги | Small watercolor and ink vignette on white paper, loose edges, no background: (1) a burgundy hardcover thesis with gold lettering; (2) a leather prayer book with brass corners and a silk ribbon; (3) a stitched archive file with numbered pages and a seal; (4) a hardcover binder folder for documents with a cloth spine and a label; (5) an open ring binder with magazines; (6) an embossed pass booklet and a stamp. Same hand and palette as the hero. |
| `process-1.webp`, `process-2.webp`, `process-3.webp` | 640×440 | «Як працюємо» | Watercolor and ink sketchbook drawing on white paper, loose edges: (1) a parcel of an old book wrapped in paper and string on a workshop table; (2) samples of bookcloth and leather, a bone folder, an awl and thread; (3) a restored book with a red silk bookmark. No people. |

Вже є й використовуються: `hero.webp` (вирізано з макета, 1031 px завширшки, тому на екранах ширших за 1600 px трохи м'якне), `logo.webp`, `papky / zhurnaly / dyplomy / dokumenty.webp`, `street.webp`.

## Гербарій (`public/illustrations/botanic/`)

| Файл | Розмір | Де | Промпт |
|---|---|---|---|
| `hero.webp` (заміна) | 2400×1400 | Перший екран | Botanical still life, top-down, on natural cream paper: an old olive-green cloth-bound book with fine gold botanical tooling and raised bands, lying on herbarium sheets with catalogue numbers «№ 317», «№ 428», «№ 563» written in ink; pressed pink poppies, blue cornflowers, violets and a fern; a linen bookmark ribbon. Soft daylight, delicate watercolor-like rendering, objects lying flat on the page, background fades into plain paper at the edges. No people. |
| `plant-dyplomni.webp` | 400×480, вертикально | «Палітурні роботи», № 01 | A pressed sprig of lavender, herbarium specimen, soft botanical watercolor on plain cream paper, no background, no text. |
| `plant-tserkovni.webp` | 400×480 | № 02 | A pressed olive branch with a few leaves, same style. |
| `plant-arkhiv.webp` | 400×480 | № 03 | A single dried autumn leaf, pressed, same style. |
| `plant-papky.webp` | 400×480 | № 04 | A single pressed fern frond, same style. |
| `plant-zhurnaly.webp` | 400×480 | № 05 | A single pressed poppy, same style. |
| `plant-perepustky.webp` | 400×480 | № 06 | A few pressed field grass stems, same style. |

Вже є: `hero.webp` (з макета), `logo.webp`, `papky / zhurnaly / dyplomy / dokumenty.webp`, `envelope.webp` (конверт із лавандою, той самий предмет із макета), `sprig-poppy / sprig-cornflower / sprig-umbel.webp` (рослини по краях секції «Як працюємо» і в підвалі).

## Книжкова аристократія (`public/illustrations/aristocrat/`)

| Файл | Розмір | Де | Промпт |
|---|---|---|---|
| `engraving-1.webp`, `engraving-2.webp`, `engraving-3.webp` | 480×480 | «Як працюємо» (на смарагдовому фоні) | Monochrome antique engraving, white line art on a black background (it is tinted gold on the site): (1) an open book; (2) bookbinding tools — a bone folder, awl, needle and thread, a brass finishing tool; (3) an antique cast-iron book press. 19th-century copperplate style, fine hatching. |

Вже є (вирізано з макета клієнта): `hero.webp` і `hero-640.webp` (бордова книжка з монограмою на оксамиті; 970 px завширшки, тож для екранів понад 1600 px варто мати версію 2560×1440 за тим самим сюжетом), `papky / zhurnaly / dyplomy / dokumenty.webp`. Золоте тиснення з монограмою «П» (`src/components/Emblem.astro`) лишається в контактах і показується на першому екрані, якщо фото колись приберуть.
