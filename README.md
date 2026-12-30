<img src="assets/logo-horizontal.png" alt="W.O.H, Waste Oil Hospital, مستشفى الزيوت الهالكة" width="420">

# Soap calculator for used frying oil

**[Open the calculator](https://ali-almohsen.github.io/soap-calculator/)** · [بالعربية](#بالعربية)

[![tests](https://github.com/ali-almohsen/soap-calculator/actions/workflows/test.yml/badge.svg)](https://github.com/ali-almohsen/soap-calculator/actions/workflows/test.yml)

Pick the oil, enter its weight, and get the sodium or potassium hydroxide and the water to weigh. In Arabic and English, on a phone or a computer.

![Used frying oil flowing from a pan through a funnel and becoming soap bars](assets/cover.png)

> **Sodium hydroxide causes severe burns.** Read [the safety page](docs/safety.md) before you open it. The soap is for cleaning, not for the face or body.

## What it does

- 14 oils, alone or mixed, and a cautious choice when you do not know the oil, with saponification ranges from Codex Alimentarius
- Doses on the lowest value of the range, so an oil inside it never gets too much base, and shows the superfat at both ends
- Takes a saponification value you measured yourself, which is better than any table
- Turns titration readings into acid value, free fatty acids and saponification value

Used oil differs from fresh oil, and its acidity depends on how it was used, not only on its type. The result is an estimate: start with a small batch and test the soap.

## Use the code

No dependencies. Works in the browser and in Node.

```js
const { batch } = require('./src/soap-calc.js');
batch({ parts: [{ mass: 1000, svMin: 191, svMax: 191 }], base: 'NaOH', purity: 98, superfat: 5, lyeConcentration: 30 });
// baseToWeigh: 131.99 g, water: 299.18 g
```

`npm test` runs the tests. The expected values were worked out by hand. The equations are in [docs/chemistry.md](docs/chemistry.md) and the sources in [docs/sources.md](docs/sources.md).

Nothing you type leaves your device. The page loads only its font from Google Fonts.

## Status

Version 1.0. The calculation is tested against values worked out by hand. No batch of soap has been made from this version's numbers yet, and new lab work is on hold for now. See the [roadmap](ROADMAP.md) and the [changelog](CHANGELOG.md).

## Help wanted

The [roadmap](ROADMAP.md) lists good first contributions. Safety problems come first: [open an issue](https://github.com/ali-almohsen/soap-calculator/issues/new/choose), in Arabic or English. Read [CONTRIBUTING.md](CONTRIBUTING.md) before a pull request.

## Who is behind it

**Ali Abbas Al Mohsen**, founder of W.O.H (Waste Oil Hospital), a project from Al-Muthanna, Iraq, that turns used frying oil into soap. It started in 2022.

Code: MIT. Text and images: CC BY 4.0. The cover illustration was generated with Google Gemini. The W.O.H name and logo identify the project; please use your own for a changed version.

## بالعربية

<div dir="rtl">

حاسبة تعطيك كمية القاعدة والماء لصنع صابون تنظيف من زيت القلي المستعمل، بالعربية والإنكليزية. **[افتح الحاسبة](https://ali-almohsen.github.io/soap-calculator/)**

- 14 نوعاً من الزيوت، منفردة أو مخلوطة، وخيار حذر إذا كنت لا تعرف نوع الزيت
- الجرعة محسوبة على أدنى قيمة في المدى حتى لا تزيد القاعدة
- حساب رقم الحموضة ورقم التصبن من قراءات المعايرة

**هيدروكسيد الصوديوم يسبب حروقاً شديدة.** البس نظارة وقفازات، وأضف القاعدة إلى الماء ببطء ولا تعكس. الصابون للتنظيف وليس للوجه أو الجسم.

المؤسس: **علي عباس المحسن**، المثنى، العراق.

</div>
