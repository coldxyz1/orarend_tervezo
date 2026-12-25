/* Tárgyadatok: ttr.sze.hu, Mérnökinformatikus (BSc) mintatanterv 2025 (IVIN_BMI_6).
   Sor: kód|név|elmélet|gyakorlat|labor|projekt|aszinkron|számonkérés|kredit|ajánlott félév|előfeltétel
   Számonkérés: V vizsga, F folyamatos, B beszámoló, A aláírás */
const NYERS = {
kot: `GKNB_MSTM065|Algoritmusok és adatstruktúrák|2|2|0|0|0|V|5|1|
GKNB_AUTM077|Digitális logikai rendszerek és kapcsolások informatikusoknak|2|0|0|0|0|V|3|1|
GKNB_MSTM064|Diszkrét matematika|2|2|0|0|0|V|5|1|
KGNB_NETM042|Közgazdaságtan|1|0|0|0|3|V|4|1|
GKNB_MSTM001|Matematika 1.|4|2|0|0|0|V|5|1|
GKNB_INTM112|Python alapok informatikusoknak|0|2|0|0|0|V|3|1|
GKNB_INTM110|Számítógép architektúrák|3|0|0|0|0|V|4|1|
GKNB_INTM111|Digitális kompetenciák, önálló képzési stratégia|2|0|0|0|0|F|2|1|
GKNB_INTM182|Rendszer és domain modellezés|1|1|0|0|0|F|4|2|
KGNB_MMTM048|Vállalatgazdaságtan|3|0|0|0|0|V|5|2|
GKNB_INTM118|Szoftvertechnológia 1.|2|0|0|0|0|V|3|2|
GKNB_INTM115|Operációs rendszerek|2|0|0|0|0|V|3|2|
GKNB_INTM183|Projektmenedzsment alapjai|1|1|0|0|0|F|4|2|
GKNB_INTM114|Programozás|2|2|0|0|0|V|5|2|
GKNB_MSTM059|Matematika 2.|4|2|0|0|0|V|5|2|GKNB_MSTM001
GKNB_INTM185|Unix operációs rendszerek|0|2|0|0|0|V|3|3|
GKNB_INTM121|Számítógép-hálózatok|3|0|0|0|0|V|4|3|
GKNB_INTM122|Szoftvertechnológia 2.|0|0|0|2|0|V|3|3|GKNB_INTM118
GKNB_INTM167|Szakmai gyakorlat|0|0|0|0|0|A|0|3|
GKNB_INTM119|OO programozás|1|3|0|0|0|V|5|3|GKNB_INTM114
GKNB_INTM184|Adatbázis-kezelés alapjai|1|2|0|0|0|F|4|3|GKNB_INTM182
GKNB_MSTM100|Matematika 3. (valószínűségszámítás)|2|2|0|0|0|V|5|3|GKNB_MSTM008 VAGY GKNB_MSTM059
GKNB_INTM186|Adatbázis-kezelés projektalapon|0|0|0|2|0|F|4|4|GKNB_INTM184
GKNB_MSTM087|Bevezetés az adatelemzésbe|0|2|0|0|0|F|3|4|GKNB_MSTM011 ÉS GKNB_INTM112
GKNB_FKTM045|Fizika informatikusoknak|2|2|0|0|0|V|4|4|GKNB_MSTM001 ÉS GKNB_INTM112
GKNB_INTM124|Mesterséges intelligencia|2|2|0|0|0|V|5|4|GKNB_MSTM059 ÉS GKNB_INTM112
GKNB_INTM025|Rendszerüzemeltetés és biztonság|2|0|0|0|0|V|3|4|GKNB_INTM121
GKNB_INTM126|Projektmunka|0|0|0|1|0|F|6|5|GKNB_INTM118
GKNB_INTM007|Vállalati információs rendszerek|2|0|0|0|0|V|3|5|
GKNB_INTM128|Modellezés és optimalizálás a gyakorlatban|2|2|0|0|0|V|5|5|
DKNB_JTTM054|Modern információtechnológia jogi kérdései|3|0|0|0|0|V|4|5|
GKNB_INTM087|Ipar 4.0 technológiák|2|0|0|0|0|V|3|5|
GKNB_INTM187|Modern szoftverfejlesztési eszközök projektalapon|0|0|0|2|0|F|4|6|GKNB_INTM114
GKNB_INTM096|Szakdolgozati konzultáció I.|0|0|0|0|0|F|7|6|
GKNB_TATM038|Virtualizációs technológiák|3|0|0|0|0|V|5|6|GKNB_INTM121
GKNB_INTM008|IT-szolgáltatások|2|0|0|1|0|V|3|7|
GKNB_INTM097|Szakdolgozati konzultáció II.|0|0|0|0|0|F|8|7|GKNB_INTM096`,
kv: `GKNB_INTM160|3D modellezés Blenderben|2|1|1|0|0|F|5|0|
DKNB_JTTM055|A kiberbiztonság hazai és szövetségi kereteinek mérnöki relevanciái|2|0|0|0|0|F|3|0|DKNB_JTTM054
GKNB_INTM138|Adatbázis-kezelés Oracle-ben|2|2|0|0|0|V|5|0|GKNB_INTM125
MENB_BÉTM120|Adatelemzés a mezőgazdaságban és élelmiszeriparban|2|1|0|0|0|F|4|0|MENB_ÁTTM060
MENB_ÉTTM054|Adatgyűjtés a mezőgazdaságban és élelmiszeriparban|2|2|0|0|0|F|5|0|MENB_ÁTTM060
GKNB_INTM133|Adattárolás és adatkezelés Java nyelven|2|2|0|0|0|V|5|0|GKNB_INTM132
DKNB_APTM053|Adatvédelmi jog mérnöki szemmel|2|0|0|0|0|F|3|0|DKNB_JTTM054
MENB_ÁTTM060|Agrárinformatika alapjai|2|2|0|0|0|F|5|0|
GKNB_INTM151|Ajánlórendszerek alapjai|2|2|0|0|0|V|5|0|GKNB_INTM148
GKNB_AUTM001|Automatikai építőelemek|2|1|1|0|0|V|5|0|
GKNB_AUTM078|Autonóm járművek és robotok programozása|1|2|0|0|0|F|5|0|GKNB_INTM114
GKNB_KVTM029|Autóipari termékfejlesztés|2|0|0|0|0|V|4|0|
GKNB_INTM157|BA kompetenciák és módszerek|1|2|0|0|0|F|5|0|GKNB_INTM183
GKNB_INTM135|Backend fejlesztés Java környezetben|1|3|0|0|0|V|4|0|GKNB_INTM133
GKNB_INTM052|Banki informatika|2|0|0|0|0|V|3|0|
AJNB_TVTM002|Bevezetés a beágyazott rendszerekbe|1|0|1|0|0|F|2|0|AJNB_JFTM028
GKNB_INTM145|Bevezetés a kiterjesztett és virtuális valóságba|1|1|0|0|0|F|3|0|
GKNB_INTM154|Beágyazott rendszerek (IoT)|0|3|0|0|0|V|5|0|GKNB_INTM114
GKNB_INTM090|Blokklánc rendszerek|2|0|0|0|0|V|3|0|
GKNB_INTM161|CAx technológiák 1.|0|3|0|0|0|F|4|0|
GKNB_INTM162|CAx technológiák 2.|0|3|0|0|0|F|4|0|GKNB_INTM161
GKNB_INTM134|Desktop alkalmazásfejlesztés Java nyelven|2|2|0|0|0|V|5|0|GKNB_INTM132
GKNB_INTM164|Gépi látás|2|1|0|0|0|V|5|0|GKNB_INTM152
GKNB_INTM035|IT a járműgyártásban|3|0|0|0|0|V|5|0|
GKNB_INTM047|IT-beruházások megtérülése I.|3|0|0|0|0|V|5|0|
GKNB_INTM048|IT-beruházások megtérülése II.|3|0|0|0|0|V|5|0|GKNB_INTM047
GKNB_INTM036|IT-változásmenedzsment|3|0|0|0|0|V|5|0|
GKNB_INTM149|Intelligens irányítórendszerek|2|2|0|0|0|V|5|0|GKNB_INTM124
GKNB_INTM139|Intelligens robotok szimulációja és verifikációja|2|2|0|0|0|V|5|0|GKNB_AUTM078
GKNB_INTM132|Java nyelvi alapok|2|2|0|0|0|V|6|0|GKNB_INTM119
GKNB_INTM131|JavaScript alapú backend fejlesztés|1|1|0|0|0|V|3|0|GKNB_INTM049
GKNB_INTM130|JavaScript alapú frontend fejlesztés|1|1|0|0|0|V|3|0|GKNB_INTM049
AJNB_JFTM029|Járműdinamika informatikusoknak|2|2|0|0|0|F|4|0|AJNB_JFTM028
AJNB_JFTM028|Járműfejlesztés alapjai informatikusoknak|3|0|0|0|0|F|4|0|
GKNB_INTM147|Játékfejlesztés|1|1|0|0|0|F|3|0|GKNB_INTM119
GKNB_MSTM030|Kombinatorikus optimalizálás|3|0|0|0|0|V|5|0|
KGNB_VKTM007|Kommunikációs ismeretek|0|2|0|0|0|F|4|0|
MENB_ÁTTM061|Komplex informatikai rendszerek a mezőgazdaságban és élelmiszeriparban|2|1|0|0|0|F|4|0|MENB_ÁTTM060
GKNB_MSTM031|Komponens alapú programozás|3|0|0|0|0|V|5|0|
GKNB_INTM152|Képfeldolgozás|2|1|0|0|0|V|5|0|GKNB_INTM114 VAGY GKNB_INTM112 ÉS GKNB_MSTM059
GKNB_INTM137|Laravelre épülő keretrendszerek|1|2|0|0|0|V|5|0|GKNB_INTM041
GKNB_INTM148|Mesterséges intelligencia haladó|0|3|0|0|0|V|5|0|GKNB_INTM124
GKNB_INTM150|Mesterséges intelligencia tervezése|2|2|0|0|0|V|5|0|GKNB_INTM124
GKNB_INTM153|Metaheurisztikus algoritmusok|0|3|0|0|0|V|5|0|GKNB_INTM114
GKNB_INTM117|Mikroelektromechanikai rendszerek|1|1|0|0|0|V|3|0|
GKNB_INTM159|Mikroelektromechanikai rendszerek haladó|2|2|0|0|0|V|6|0|GKNB_INTM114 ÉS GKNB_INTM117
GKNB_AUTM014|Mikrokontroller programozás|2|0|1|0|0|V|5|0|
GKNB_INTM136|Mobilalkalmazás fejlesztés|1|1|0|0|0|V|3|0|GKNB_INTM132
GKNB_MSTM080|Nagyteljesítményű számítási rendszerek|2|2|1|0|0|V|5|0|GKNB_MSTM077
GKNB_INTM142|Natív alkalmazásfejlesztés .NET-ben|2|2|0|0|0|V|5|0|GKNB_INTM141
GKNB_INTM041|PHP|2|2|0|0|0|V|6|0|GKNB_INTM049
GKNB_INTM141|Portálfejlesztés .NET-ben|2|2|0|0|0|V|5|0|GKNB_INTM140
GKNB_INTM140|Programozás .NET-ben|2|2|0|0|0|V|5|0|
GKNB_MSTM032|Python programozás|2|2|0|0|0|V|5|0|GKNB_MSTM065
GKNB_MSTM077|Párhuzamos programozás|2|2|0|0|0|V|4|0|GKNB_MSTM032
GKNB_MSTM033|Robot programozás|0|3|0|0|0|V|5|0|
GKNB_INTM088|SAP alkalmazói ismeretek|0|3|0|0|0|V|4|0|
GKNB_AUTM007|Szabályozástechnika|2|0|0|0|0|V|5|0|
GKNB_INTM144|Szoftver minőségbiztosítás és tesztelés|1|1|0|0|0|V|3|0|GKNB_INTM119
GKNB_INTM089|Tartalomkezelő rendszerek|2|0|0|0|0|V|3|0|GKNB_INTM041
GKNB_INTM143|Tesztelés gyakorlata|1|1|0|0|0|V|3|0|GKNB_INTM119
GKNB_INTM146|Unity alapú VR fejlesztés haladó|1|1|0|0|0|F|4|0|GKNB_INTM113
GKNB_INTM113|Unity alapú VR fejlesztések|1|1|0|0|0|F|4|0|GKNB_INTM119
GKNB_INTM049|WEB technológia|2|2|0|0|0|V|6|0|GKNB_INTM114
GKNB_INTM050|Ágazati információrendszerek I.|2|0|0|0|0|V|3|0|
GKNB_INTM051|Ágazati információrendszerek II.|2|0|0|0|0|V|3|0|GKNB_INTM050
GKNB_INTM158|Üzleti folyamatmodellezés és technikák|1|2|0|0|0|F|5|0|GKNB_INTM183
GKNB_INTM188|Üzleti intelligencia projektalapon|0|0|0|2|0|V|4|0|GKNB_INTM007`,
szab: `GKNB_ARTM003|Alkalmazott mesterséges intelligencia az autóipari szoftverekben|0|2|0|0|0|B|4|0|GKNB_ARTM002
DKNB_JTTM056|Az iratkezelés jogi és biztonsági vonatkozásai|2|0|0|0|0|F|3|0|DKNB_JTTM054
GKNB_FKTM030|Bevezetés a nukleáris technikába|2|0|0|0|0|V|2|0|
KGNB_VKTM018|Bevezetés az innováció- és kutatáskommunikációba I.|0|0|0|0|0|F|5|0|
KGNB_VKTM019|Bevezetés az innováció- és kutatáskommunikációba II.|0|0|0|0|0|F|5|0|
GKNB_FKTM027|Diagnosztikai képalkotó eljárások|2|0|0|0|0|V|2|0|
KGNB_NOKM021|Exchange Course 1.|0|0|0|0|0|F|2|0|
KGNB_NOKM022|Exchange Course 2.|0|0|0|0|0|F|3|0|
KGNB_NOKM023|Exchange Course 3.|0|0|0|0|0|F|4|0|
GKNB_VDTM001|Felsőoktatási honvédelem|0|2|0|0|0|F|3|0|GKNB_FKTM036
GKNB_FKTM023|Fizikatörténet|3|0|0|0|0|V|4|0|
SZENB_AWKM004|Gyakorlatorientált hallgatói projektrészvétel 1.|0|0|0|0|0|B|2|0|
SZENB_AWKM005|Gyakorlatorientált hallgatói projektrészvétel 2.|0|0|0|0|0|B|2|0|
GKNB_TATM036|Hang- és képtechnika alapjai|2|1|0|0|0|V|5|0|
GKNB_FKTM036|Honvédelmi alapismeretek|2|0|0|0|0|F|2|0|
SZENB_MCKM001|Junior Leadership|0|0|0|0|0|F|4|0|
KGNB_NOKM100|KULT-kredit|0|0|0|0|0|B|2|0|
GKNB_FKTM024|Komplex energetikai rendszerek|3|0|0|0|0|V|4|0|
SZENB_AWKM002|Készségfejlesztés II.|0|0|0|0|0|F|4|0|SZENB_AWKM001
SZENB_AWKM003|Készségfejlesztés III.|0|0|0|0|0|F|4|0|SZENB_AWKM001 ÉS SZENB_AWKM002
GKNB_FKTM034|Környezetkémiai alapismeretek|2|0|0|0|0|V|2|0|
GKNB_ARTM002|Modern autóipari szoftverfejlesztés alapjai|0|2|0|0|0|B|4|0|GKNB_INTM114
KGNB_MMTM041|Munkaerőpiaci ismeretek|2|0|0|0|0|V|4|0|
GKNB_FKTM033|Műszaki kémiai laboratóriumi gyakorlatok|0|0|2|0|0|F|2|0|
KGNB_MMTM248|Startup I.|0|0|0|0|0|F|2|0|
KGNB_VKTM026|Startup II.|0|0|0|0|0|F|4|0|KGNB_VKTM017 VAGY KGNB_MMTM248
AKNB_SSTM197|Színházi alkotás és előadástechnika|0|2|0|0|0|F|2|0|
KGNB_MMTM085|Termelésmenedzsment|2|0|0|0|0|V|4|0|
EKNB_KETM032|Térinformatika|0|3|0|0|0|F|4|0|
AKNB_BHTM164|Értékek és kihívások|2|0|0|0|0|F|3|0|
AKNB_SSTM186|Önkéntes segítő gyakorlat|0|1|0|0|0|F|2|0|`,
egyeb: `GKNB_INTM108|Szakmentori konzultáció I.|0|1|0|0|0|B|2|1|
GKNB_INTM109|Szakmentori konzultáció II.|0|1|0|0|0|B|2|2|
KGNB_NOKM079|Műszaki szakmai idegen nyelv I.|0|2|0|0|0|B|2|1|
KGNB_NOKM080|Műszaki szakmai idegen nyelv II.|0|2|0|0|0|B|2|2|
TKNB_TSKM001|Testnevelés / Úszás|0|2|0|0|0|B|2|0|
TKNB_TSKM002|Testnevelés / Erő|0|2|0|0|0|B|2|0|
TKNB_TSKM003|Testnevelés / Állóképesség|0|2|0|0|0|B|2|0|
TKNB_TSKM004|Testnevelés / Sportági ismeret|0|2|0|0|0|B|2|0|
AKNB_TTTM153|Proszeminárium|0|0|0|0|0|B|4|1|
AKNB_TTTM343|Hatékony tanulás|0|2|0|0|0|F|4|0|
SZENB_AWKM001|Készségfejlesztés I.|0|0|0|0|0|A|2|0|
GKNB_MITM001|Mesterséges intelligencia alapjai|0|0|0|0|0|F|2|0|
GKNB_INTM400|Záróvizsga-felkészítő|0|2|0|0|0|B|6|0|
KGNB_NOKM015|ORIGO felsőfokú nyelvvizsga-felkészítő I.|0|4|0|0|0|B|0|0|
KGNB_NOKM027|ORIGO felsőfokú nyelvvizsga-felkészítő II.|0|4|0|0|0|B|0|0|KGNB_NOKM015
KGNB_NOKM014|ORIGO középfokú nyelvvizsga-felkészítő I.|0|4|0|0|0|B|0|0|
KGNB_NOKM026|ORIGO középfokú nyelvvizsga-felkészítő II.|0|4|0|0|0|B|0|0|KGNB_NOKM014`
};
/* A Neptun tárgykeresőjében a 2026/27/2 félévre meghirdetett tárgyak (2026. december 25-i állapot) */
const TAVASZ = new Set(`GKNB_INTM186 MENB_ÉTTM054 GKNB_INTM133 GKNB_INTM051 MENB_ÁTTM060 GKNB_KVTM029 GKNB_AUTM001 GKNB_INTM052 GKNB_MSTM087 GKNB_INTM090 GKNB_INTM162 GKNB_MSTM064 GKNB_FKTM045 GKNB_FKTM023 GKNB_TATM036 AKNB_TTTM343 GKNB_FKTM036 GKNB_INTM087 GKNB_INTM035 GKNB_INTM048 GKNB_INTM008 GKNB_INTM036 AJNB_JFTM028 GKNB_INTM152 SZENB_AWKM002 SZENB_AWKM003 GKNB_MSTM030 KGNB_VKTM007 GKNB_FKTM024 MENB_ÁTTM061 GKNB_FKTM034 KGNB_NOKM100 GKNB_INTM137 GKNB_MSTM059 GKNB_MSTM100 GKNB_INTM124 GKNB_INTM150 GKNB_INTM117 GKNB_AUTM014 GKNB_ARTM002 KGNB_NOKM079 KGNB_NOKM080 GKNB_INTM119 GKNB_INTM115 KGNB_NOKM027 KGNB_NOKM014 KGNB_NOKM026 AKNB_SSTM186 GKNB_INTM041 GKNB_INTM114 GKNB_INTM140 GKNB_INTM183 GKNB_INTM182 GKNB_INTM025 GKNB_MSTM033 KGNB_VKTM026 GKNB_INTM096 GKNB_INTM097 GKNB_INTM167 GKNB_INTM109 AKNB_SSTM197 GKNB_INTM118 KGNB_MMTM085 TKNB_TSKM001 TKNB_TSKM002 TKNB_TSKM003 TKNB_TSKM004 GKNB_INTM158 KGNB_MMTM048 GKNB_INTM007 GKNB_INTM049 GKNB_INTM400 GKNB_INTM160`.split(' '));
/* Megajánlott jegy a TTR-ben elérhető legfrissebb tematika szerint */
const MEGAJANLOTT = {
GKNB_MSTM033:'órai aktivitásra', GKNB_AUTM001:'legalább közepes ZH-kra', KGNB_MMTM085:'a két ZH-n összesen 60%',
GKNB_INTM087:'esszé és ZH, mindkettő legalább négyes', GKNB_INTM090:'két ZH-val', GKNB_INTM117:'ha a két ZH együtt legalább közepes',
GKNB_FKTM034:'a 14. heti ZH kiváltja a vizsgát'};
/* Jelenlét a TTR-ben elérhető legfrissebb tematika szerint. e/g: kell-e bejárni előadásra, gyakorlatra vagy laborra */
const JELENLET = {
GKNB_MSTM059:{e:0,g:0,ev:'2022/23',sz:'Nincs jelenléti feltétel. Az aláíráshoz a 6. és a 12. heti beszámoló együtt legalább 50% legyen.'},
GKNB_INTM114:{e:0,g:0,ev:'2023/24',sz:'Nincs benne jelenléti feltétel. A végén ötfeladatos Moodle-vizsga van.'},
KGNB_MMTM048:{e:0,g:0,ev:'2017/18',sz:'Nincs benne jelenléti feltétel, kollokviummal zárul.'},
GKNB_INTM182:{e:1,g:1,ev:'2025/26',sz:'Az aláírás feltétele a részvétel az órákon. A jegy egy projektfeladatból jön.'},
GKNB_INTM183:{e:1,g:1,ev:'2025/26',sz:'Kötelező a jelenlét, legfeljebb 3 hiányzás lehet. A jegy projektfeladatokból jön.'},
GKNB_INTM118:{e:0,g:0,ev:'2023/24',sz:'Az aláírásnak nincs feltétele, de vizsgázni csak elfogadott félévközi feladattal lehet.'},
GKNB_INTM115:{e:0,g:0,ev:'2024/25',sz:'Nincs jelenléti feltétel. Az aláíráshoz két ZH kell, egyenként legalább 50%.'},
GKNB_INTM109:{e:0,g:0,ev:'2023/24',sz:'Nincs jelenléti feltétel. Az aláíráshoz rövid feladatokat kell megoldani.'},
TKNB_TSKM001:{e:0,g:0,ev:'2017/18',sz:'Haladóknak 1000 méter időre, vagy összesen 8000 méter az órákon. Kezdőknek 200 méter folyamatosan.'},
KGNB_VKTM007:{e:0,g:1,ev:'2017/18',sz:'Kötelező a jelenlét, legfeljebb 2 hiányzás lehet. Nincs vizsga, a jegy órai feladatokból és tesztből jön.'},
GKNB_INTM090:{e:0,g:0,ev:'2023/24',sz:'Nincs jelenléti feltétel. Két legalább 50%-os ZH kell, és megajánlott jegyet is érhetnek.'},
GKNB_INTM160:{e:1,g:1,ev:'2023/24',sz:'Minden órára be kell járni, legfeljebb 3 hiányzás lehet.'},
GKNB_MSTM033:{e:0,g:1,ev:'2017/18',sz:'Kötelező a jelenlét, legfeljebb 3 hiányzás lehet.'},
AJNB_JFTM028:{e:0,g:0,ev:'2023/24',sz:'Nincs benne jelenléti feltétel, de a heti kvízek adják a jegy 14%-át.'},
GKNB_INTM117:{e:0,g:0,ev:'2023/24',sz:'Nincs jelenléti feltétel. Az aláíráshoz két sikeres ZH kell.'},
GKNB_INTM008:{e:1,g:1}, GKNB_INTM035:{e:1,g:1}, MENB_ÁTTM060:{e:1,g:1}};
/* Tematika szerint be kell-e járni. Ha nincs adat, a gyakorlat kötelezőnek számít, az előadás nem. */
const temKell = (kod,t) => { const j = JELENLET[kod]; return t === 'E' ? !!j?.e : j ? !!j.g : true; };
/* Kreditkeretek a TTR szerint (összesen 210) */
const KERET = [['kot','Kötelező',151],['kv','Kötelezően választható',49],['szab','Szabadon választható',10]];
const ROVID = {GKNB_MSTM059:'Matek 2',GKNB_INTM114:'Prog',KGNB_MMTM048:'Vállg.',GKNB_INTM182:'Domain',GKNB_INTM183:'Projekt',GKNB_INTM118:'Szoft. 1',
GKNB_INTM115:'Opre',GKNB_INTM109:'Mentor',TKNB_TSKM001:'Úszás',GKNB_INTM160:'Blender',GKNB_INTM087:'Ipar 4.0',GKNB_MSTM001:'Matek 1',GKNB_MSTM064:'Diszkrét',
GKNB_MSTM065:'Algo',GKNB_INTM112:'Python',GKNB_INTM110:'Szgarch',GKNB_AUTM077:'Diglog',KGNB_NETM042:'Közgáz',GKNB_INTM111:'Digkomp',GKNB_INTM119:'OO prog',
GKNB_MSTM100:'Matek 3',GKNB_INTM121:'Hálózatok',GKNB_INTM122:'Szoft. 2',GKNB_INTM184:'Adatb.',GKNB_INTM124:'MI',GKNB_FKTM045:'Fizika',GKNB_MSTM033:'Robot',KGNB_VKTM007:'Komm.',GKNB_INTM090:'Blokk'};
/* Nappali tanórák: neptun.sze.hu, „Nappali tagozatos órarendi órák beosztása" */
const ORAK = ['8:30-9:15','9:25-10:10','10:20-11:05','11:15-12:00','12:10-12:55','13:05-13:50','14:00-14:45','14:50-15:35','15:40-16:25','16:30-17:15','17:20-18:05','18:10-18:55','19:00-19:45'].map(x=>x.split('-'));
const NAPOK = ['Hétfő','Kedd','Szerda','Csütörtök','Péntek'];
const FELEV = {nev:'2026/27/2',eleje:'2027-02-01',vege:'2027-05-08'};
const CSOPORT = {kot:'Kötelező',kv:'Kötelezően választható',szab:'Szabadon választható',egyeb:'Kritérium, tesi, egyéb'};
const TARGY = {};
for (const cs in NYERS) for (const sor of NYERS[cs].split('\n')) {
  const [kod,nev,e,g,l,p,a,sz,kr,f,elo] = sor.split('|');
  TARGY[kod] = {kod,nev,e:+e,g:+g,l:+l,p:+p,a:+a,sz,kr:+kr,f:+f,elo,cs,tavasz:TAVASZ.has(kod),meg:MEGAJANLOTT[kod]||'',rov:ROVID[kod]||nev};
}
/* Tavasszal csak vizsgakurzusa van, vagyis nincs órája (Neptun, 2026/27/2) */
const VIZSGAK = new Set(['GKNB_INTM087','GKNB_INTM007','GKNB_INTM008']);
/* Kurzusok a Neptunból, 2026. december 25-i állapot.
   Sor: kód|típus|idei helyek csoportonként|tavalyi (2025/26/2) csoportok: jel nap+tanóra[+nap+tanóra] létszám/limit
   A tanóra 0-tól számozott; "tele" = betelt, a pontos szám nincs meg. Úszásnál csak az UH jelű csoportok. */
const KURZUS = {};
for (const sor of `GKNB_MSTM059|E|300|01 H2+Sze2 318/320, 21 H8+P0 313/320
GKNB_MSTM059|G|50 50 50 50 50 50|02 H6 60/60, 03 H8 tele, 04 P2 59/60, 05 P0 55/60, 06 Cs8 tele, 07 H0 38/60, 23 Cs6 tele, 26 Cs8 tele
GKNB_INTM114|E|315|01 H6 271/280
GKNB_INTM114|G|45 45 45 45 45 45 45|02 Sze6 39/40, 03 Sze0 40/40, 04 H4 41/41, 05 Sze8 40/40, 06 Sze10 31/40, 07 Sze4 40/40, 08 K4 40/40
KGNB_MMTM048|E|190|02 K8 180/190
GKNB_INTM182|E|300|01 Cs4 250/300
GKNB_INTM182|G|300|02 Cs5 250/300
GKNB_INTM183|E|53 53 53 53 53|01 Sze0 80/80, 03 Sze2 73/80, 05 Sze4 81/81, 07 K2 42/80, 09 K0 74/80, 11 Sze0 69/80
GKNB_INTM183|G|53 53 53 53 53|02 Sze1 80/80, 04 Sze3 73/80, 06 Sze5 81/81, 08 K3 42/80, 10 K1 74/80, 12 Sze1 69/80
GKNB_INTM118|E|330|01 Cs2 255/300
GKNB_INTM115|E|380|01 K2 319/428
GKNB_INTM109|G|80 80 80|02 Cs6 99/100, 03 Cs1 100/100
TKNB_TSKM001|G|25 12 24 24 24 18 24 18 18 24 24 24 18 24 24 18 24 24 24 24 18 24 24 18 25 24 24 24|UH01 H1 24/25, UH02 H2 22/22, UH03 H3 24/24, UH04 H6 25/25, UH05 K0 24/24, UH06 K1 17/18, UH27 K2 24/24, UH28 K3 22/24, UH07 K4 23/24, UH08 K5 25/25, UH09 Sze0 18/18, UH10 Sze2 24/24, UH11 Sze3 24/24, UH12 Sze4 25/25, UH13 Sze5 18/19, UH14 Sze6 24/24, UH15 Cs0 23/25, UH16 Cs1 18/18, UH17 Cs1 22/25, UH18 Cs2 23/24, UH19 Cs2 23/25, UH20 Cs3 22/24, UH21 Cs4 17/18, UH22 P0 20/24, UH23 P1 24/24, UH24 P1 18/18, UH25 P2 22/25, UH26 P3 25/25
GKNB_INTM160|E|40|01 H6 46/46
GKNB_INTM160|G|40|02 H8 46/46
GKNB_INTM160|L|40|03 H9 46/46
KGNB_VKTM007|G|20 20|A H6 24/35, B K6 35/35
AJNB_JFTM028|E|100|01 Sze10 97/100
GKNB_INTM090|E|80|
GKNB_MSTM033|G|24|
GKNB_INTM117|E|60|
GKNB_TATM036|E|100|`.split('\n')) {
  const [kod,t,hely,cs] = sor.split('|');
  (KURZUS[kod] ??= {})[t] = {idei:hely.split(' ').map(Number), tavaly:cs ? cs.split(', ').map(x => {
    const [n,ido,l] = x.split(' '), [fo,lim] = l === 'tele' ? [null,null] : l.split('/').map(Number);
    return {n, fo, lim, tele:l === 'tele' || fo >= lim, h:ido.split('+').map(y => { const [,a,b] = y.match(/^(\D+)(\d+)$/); return [['H','K','Sze','Cs','P'].indexOf(a),+b]; })};
  }) : []};
}
/* Felvételi sürgősség: 3 = elsőként, 2 = siess vele, 1 = ráér, 0 = nincs adat.
   Elsőként: tavaly többen vették fel, mint ahány hely idén van, vagy összesen legfeljebb 50 hely van.
   Siess: a helyek legalább 93%-a kellett volna a tavalyiaknak, vagy a csoportok legalább fele (majdnem) betelt. */
function surgos(kod) {
  const k = KURZUS[kod]; if (!k) return {szint:0, kicsi:999, ok:''};
  let szint = 1, ok = '', kicsi = 999; const ossz = a => a.reduce((x,y) => x+y,0), be = (sz,o) => { if (sz > szint || !ok) { ok = o; szint = Math.max(szint,sz); } };
  for (const t in k) {
    const {idei,tavaly} = k[t], hely = ossz(idei), fo = tavaly.every(c => c.fo !== null) ? ossz(tavaly.map(c => c.fo)) : null;
    kicsi = Math.min(kicsi, ossz(idei)/idei.length);
    if (!tavaly.length) { be(hely <= 50 ? 3 : hely <= 80 ? 2 : 1, `Idén összesen ${hely} hely van rá.`); continue; }
    if (fo !== null) be(fo > hely || hely <= 50 ? 3 : fo >= .93*hely ? 2 : 1, `Tavaly ${fo} hallgató vette fel, idén eddig ${hely} hely van.`);
    const tele = tavaly.filter(c => c.tele || c.fo >= .95*c.lim).length;
    if (tavaly.length > 1 && tele*2 >= tavaly.length) be(2, `Tavaly ${tavaly.length} csoportból ${tele} (majdnem) betelt, a jó időpontok fogynak el előbb.`);
  }
  return {szint, kicsi, ok};
}
/* A betölthető sablon: a 2. félév kötelezői, úszás, Kommunikációs ismeretek és Blokklánc */
const SABLON = {
  nev:'2. félév, 40 kredit',
  targyak:['GKNB_MSTM059','GKNB_INTM114','KGNB_MMTM048','GKNB_INTM182','GKNB_INTM183','GKNB_INTM118','GKNB_INTM115','GKNB_INTM109','TKNB_TSKM001','KGNB_VKTM007','GKNB_INTM090'],
  regi:'GKNB_MSTM059 GKNB_INTM114 KGNB_MMTM048 GKNB_INTM182 GKNB_INTM183 GKNB_INTM118 GKNB_INTM115 GKNB_INTM109 TKNB_TSKM001 GKNB_INTM160 GKNB_INTM087',
  kesz:Object.values(TARGY).filter(t=>t.f===1&&t.kod!=='KGNB_NOKM079').map(t=>t.kod).concat('SZENB_AWKM001','GKNB_MITM001'),
  napok:['b','b','b','b','x']
};
if (typeof module!=='undefined') module.exports={TARGY,SABLON,ORAK,NAPOK,JELENLET,temKell,KERET,TAVASZ,VIZSGAK,KURZUS,surgos};
