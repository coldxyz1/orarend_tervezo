# Órarendtervező

Vizuális órarendtervező a Széchenyi István Egyetem mérnökinformatikus BSc hallgatóinak.

**Megnyitás: https://coldxyz1.github.io/orarend_tervezo/**

Három nézet:

- **Órarend:** megmondja, heti hány napot és hány órát kell ténylegesen bent lenned. Ami világít, arra be kell menni, a halvány kihagyható. Az órák húzhatók, rögzíthetők, egy nap a nevére kattintva szabaddá tehető.
- **Felvétel:** milyen sorrendben érdemes felvenni a tárgyakat a férőhelyek alapján, tartalék csoportokkal.
- **Kreditek:** mennyi van meg a 210-ből, és mennyi lesz a tavaszi félévvel, a mintaterv félévenkénti térképén.

A mintaterv mind a 153 tárgya benne van. A terv linkkel megosztható, fájlba menthető, naptárba (.ics) exportálható, nyomtatható. Alapból sötét, a menüből világosra váltható.

Minden a böngészőben fut, nincs regisztráció és nincs szerver.

## Adatok

A tárgyak a [ttr.sze.hu](https://ttr.sze.hu) „Mérnökinformatikus (BSc) mintatanterv 2025" listájából, a tavaszi kínálat a Neptun 2026. december 25-i állapotából származik. A megajánlott jegyek a legfrissebb elérhető tematikák alapján szerepelnek, félévente változhatnak. A tavalyi időpontok és létszámok a Neptun 2025/26/2 félévéből valók, idén változhatnak. Kurzusadat csak néhány, főleg 2. féléves tárgyhoz van.

A jelenléti szabályok a TTR-ben elérhető legfrissebb tematikákból valók, ezek között régebbiek is vannak, és az oktató eltérhet tőlük.

A sürgősség számítása: „elsőként”, ha tavaly többen vették fel, mint ahány hely idén van, vagy összesen legfeljebb 50 hely van; „siess vele”, ha a tavalyi létszám az idei helyek legalább 93%-a, vagy a tavalyi csoportok legalább fele szinte betelt. Nem hivatalos oldal.

## Fejlesztés

Nincs build. `adat.js` a tárgyadat, `megoldo.js` a rendező, `app.js` a felület. Teszt: `node teszt.js`. Ha egy fájl változik, az `index.html`-ben a hozzá tartozó `?v=` értéket is cseréld, különben a böngészők a régit használják.
