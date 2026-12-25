# Órarendtervező

Vizuális órarendtervező a Széchenyi István Egyetem mérnökinformatikus BSc hallgatóinak.

**Megnyitás: https://coldxyz1.github.io/orarend_tervezo/**

- A 2025-ös mintaterv mind a 153 tárgya benne van óraszámmal, kredittel, előfeltétellel.
- A nap nevére kattintva megadod, mikor érsz rá, és az oldal összerak több változatot.
- Felvételi sorrend: megmutatja, melyik tárgyat érdemes elsőként felvenni, mert kevés a hely, és melyik ér rá.
- A 2. félév tárgyainál a tavalyi csoportok időpontja és telítettsége is látszik, tartalékkal, ha a tiéd betelne.
- Az órák húzhatók, rögzíthetők, a foglalt idősávok kijelölhetők.
- Ha kijön a hivatalos órarend, beírhatók a valódi csoportok, és a rendező azokból választ.
- Alapból sötét mód, a menüből világosra váltható. Mobilon is működik.
- Megosztható linkkel, menthető fájlba, exportálható naptárba (.ics), nyomtatható.

Minden a böngészőben fut, nincs regisztráció és nincs szerver.

## Adatok

A tárgyak a [ttr.sze.hu](https://ttr.sze.hu) „Mérnökinformatikus (BSc) mintatanterv 2025" listájából, a tavaszi kínálat a Neptun 2026. december 25-i állapotából származik. A megajánlott jegyek a legfrissebb elérhető tematikák alapján szerepelnek, félévente változhatnak. A tavalyi időpontok és létszámok a Neptun 2025/26/2 félévéből valók, idén változhatnak. Kurzusadat csak néhány, főleg 2. féléves tárgyhoz van.

A sürgősség számítása: „elsőként”, ha tavaly többen vették fel, mint ahány hely idén van, vagy összesen legfeljebb 50 hely van; „siess vele”, ha a tavalyi létszám az idei helyek legalább 93%-a, vagy a tavalyi csoportok legalább fele szinte betelt. Nem hivatalos oldal.

## Fejlesztés

Nincs build. `adat.js` a tárgyadat, `megoldo.js` a rendező, `app.js` a felület. Teszt: `node teszt.js`. Ha egy fájl változik, az `index.html`-ben a hozzá tartozó `?v=` értéket is cseréld, különben a böngészők a régit használják.
