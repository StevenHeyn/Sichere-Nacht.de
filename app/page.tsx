import type {ReactNode} from 'react';
import Link from 'next/link';
import {pageMetadata} from '../lib/seo';
import HomeScene from './components/home-scene';
import './home.css';
export const metadata=pageMetadata('Sichere Nacht | Ajax-Alarmanlagen für Privat und Gewerbe','Ajax-Sicherheitssysteme verständlich zusammenstellen: für Wohnung, Haus und Gewerbe. Transparente Einzelpreise und optionale Montageanfrage in Hamburg.','');

const values=[
 ['Auswahl mit Erklärung','Nutzen, Systembedarf und Grenzen jedes Geräts erkennen.'],
 ['Preise nachvollziehen','Einzelartikel, Umsatzsteuer und Versand getrennt sehen.'],
 ['Montage bewusst wählen','Selbst montieren oder separat im Raum Hamburg anfragen.']
];
const objects:{slug:string;title:string;text:string;link:string;icon:ReactNode}[]=[
 {slug:'wohnung',title:'Wohnung',text:'Eingang, erreichbare Fenster und die Räume, in denen Erkennung sinnvoll ist.',link:'Orientierung für Wohnungen',icon:<><rect x="14" y="6" width="60" height="64"/><path d="M14 22h60M14 38h60M14 54h60M44 6v64"/><rect x="46" y="40" width="26" height="12" className="isLight"/></>},
 {slug:'haus',title:'Haus',text:'Etagen, Keller, Terrasse und Außenhaut gemeinsam betrachten.',link:'Orientierung für Häuser',icon:<><path d="M10 34 44 6l34 28"/><path d="M18 28v42h52V28"/><path d="M38 70V50h12v20"/><rect x="24" y="36" width="10" height="10" className="isLight"/><rect x="54" y="36" width="10" height="10"/></>},
 {slug:'gewerbe',title:'Gewerbe',text:'Büro, Laden oder Lager mit passenden Bereichen und Benutzerrechten planen.',link:'Orientierung für Gewerbe',icon:<><path d="M6 70h76M12 70V22h64v48"/><path d="M8 22l8-14h56l8 14"/><rect x="18" y="32" width="30" height="24" className="isLight"/><path d="M56 70V36h14v34"/></>}
];
const devices=[
 {name:'Hub 2 Plus',image:'/ajax-images/38245.40.WH1.webp',width:680,height:680,alt:'Ajax Hub 2 Plus, weiße Zentrale',text:'Die Zentrale. Sie verbindet alle Melder und meldet Ereignisse an die App.',limit:'Braucht Strom und eine Verbindung über Ethernet, WLAN oder Mobilfunk.'},
 {name:'DoorProtect',image:'/ajax-images/38099.03.WH1.webp',width:680,height:680,alt:'Ajax DoorProtect, weißer Öffnungsmelder',text:'Meldet, wenn eine Tür oder ein Fenster geöffnet wird.',limit:'Erkennt kein eingeschlagenes Glas, dafür gibt es eigene Glasbruchmelder.'},
 {name:'MotionCam',image:'/ajax-images/119282.310.WH1.webp',width:226,height:205,alt:'Ajax MotionCam, weißer Bewegungsmelder mit Kamera',text:'Bewegungsmelder, der bei Alarm Fotos zur Überprüfung aufnimmt.',limit:'Fotoverifizierung funktioniert nur mit einer passenden Zentrale.'}
];
const steps=[
 ['Objekt beschreiben','Räume, Etagen und zugängliche Türen und Fenster erfassen.'],
 ['Schutz auswählen','Öffnungsmeldung, Bewegung und optionale Ergänzungen unterscheiden.'],
 ['Auswahl prüfen','Mengen ändern, Systemgrenzen sehen, Gesamtpreis nachvollziehen.'],
 ['Bewusst bestellen','Kaufart, Lieferbedingungen und Montageanfrage getrennt bestätigen.']
];
const promises=[
 {title:'Ein Ansprechpartner für deinen Kauf',text:'Du bestellst bei Sichere-Nacht.de. Fragen, Rechnung und Kundenservice bleiben bei uns. Den rechtlichen Verkäufer nennen Impressum und AGB.',href:'/versand',link:'Versandablauf'},
 {title:'Keine beliebigen Gerätemischungen',text:'Funk, Fibra, Fotoverifizierung und Video brauchen passende Komponenten. Wir zeigen die Voraussetzungen.',href:'/ratgeber/jeweller-fibra-vergleich',link:'Systeme unterscheiden'},
 {title:'Rückfrage statt geratenem Standardset',text:'Bei besonderen Grundrissen, Haustieren oder einer vorhandenen Anlage beraten wir vor dem Kauf.',href:'/kontakt',link:'Beratung anfragen'}
];
const limits=[
 ['Keine Leitstelle im Warenkauf','Eine Aufschaltung und mögliche laufende Kosten werden gesondert vereinbart.'],
 ['Keine automatische Anerkennung durch Versicherer','Anforderungen stimmst du mit deinem Versicherer ab. Ein zertifiziertes Gerät ist keine Freigabe der ganzen Installation.'],
 ['Keine Lieferzusage ohne Prüfung','Ein Produktbild ist kein Lagerbestand. Die Verfügbarkeit prüfen wir vor jeder Zusage.']
];
const questions:[string,ReactNode][]=[
 ['Ist eine Leitstelle enthalten?',<>Nicht im Warenkauf enthalten. Eine Aufschaltung an eine Leitstelle vereinbarst du separat mit einem Anbieter; dabei können laufende Kosten entstehen. <Link href="/kontakt">Beratung anfragen</Link></>],
 ['Kann ich alle Geräte selbst montieren?',<>Viele Funkmelder ja, zum Beispiel <span translate="no">DoorProtect</span> oder <span translate="no">MotionCam</span>, wenn du die Funkverbindung am Montageort prüfst und der Herstelleranleitung folgst. Fibra-Geräte, alles mit Netzspannung oder Wasseranschluss und besondere Objekte brauchen eine Fachplanung. <Link href="/montage-hamburg">Montage in Hamburg anfragen</Link></>],
 ['Ist die Anlage automatisch vom Versicherer anerkannt?','Klär die Anforderungen vorher mit deinem Versicherer, denn eine automatische Anerkennung gibt es nicht. Ein zertifiziertes Gerät allein gibt nicht die ganze Installation frei. Nennt dein Versicherer konkrete Vorgaben, prüfen wir mit dir, welche Geräte dazu passen.'],
 ['Sind alle Katalogartikel sofort lieferbar?',<>Wir prüfen die Verfügbarkeit, bevor wir dir eine Lieferung zusagen. Ein Artikel im Katalog heißt noch nicht, dass er auf Lager ist. <Link href="/versand">Versand und Bezahlung</Link></>]
];

function InfoIcon(){return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4.5M8 11.2v.3"/></svg>}
function CheckIcon(){return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.5 4 4 8-9"/></svg>}
function DashIcon(){return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10"/></svg>}
function PlusIcon(){return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>}

export default function Home(){return <main id="main-content" className="home">
 <section className="homeHero homeNight" aria-labelledby="hero-title"><div className="homeWrap">
  <div className="homeHeroGrid">
   <div>
    <h1 id="hero-title">Sicherheit, die du verstehst.</h1>
    <p className="homeLead">Nicht möglichst viele Geräte, sondern eine nachvollziehbare Ausstattung für deine Türen, Fenster und Räume. Für dein Zuhause und dein Unternehmen.</p>
    <div className="homeActions"><Link className="homeButton isLight" href="/konfigurator">Anlage planen</Link><Link className="homeButton isGhost" href="/shop">Produkte ansehen</Link></div>
    <p className="homeSmall">Unverbindliche Orientierung. Besondere Objekte und Installationen brauchen eine fachliche Planung.</p>
   </div>
   <HomeScene/>
  </div>
  <div className="homeStrip">{values.map(([title,text])=><div key={title}><p className="homeStripTitle">{title}</p><p>{text}</p></div>)}</div>
 </div></section>

 <section className="homeSection" aria-labelledby="objects-title"><div className="homeWrap">
  <div className="homeHeading"><h2 id="objects-title">Was möchtest du schützen?</h2><p>Wohnung, Haus und Gewerbe stellen unterschiedliche Anforderungen. Starte dort, wo du dich wiederfindest.</p></div>
  <div className="homeObjects">{objects.map(o=><article key={o.slug}><svg viewBox="0 0 88 72" aria-hidden="true">{o.icon}</svg><h3>{o.title}</h3><p>{o.text}</p><Link href={'/alarmanlagen/'+o.slug}>{o.link}</Link></article>)}</div>
 </div></section>

 <section className="homeSection isWhite" aria-labelledby="devices-title"><div className="homeWrap">
  <div className="homeHeading"><h2 id="devices-title">Drei Geräte, mit denen fast jede Anlage beginnt.</h2><p>Zu jedem Gerät steht dabei, was es kann und wo seine Grenze liegt. So stellst du nichts zusammen, was am Ende nicht zusammenpasst.</p></div>
  <div className="homeDevices">{devices.map(d=><article key={d.name}><div className="homeDevicePhoto"><img src={d.image} alt={d.alt} width={d.width} height={d.height} loading="lazy"/></div><h3 translate="no">{d.name}</h3><p>{d.text}</p><p className="homeLimit"><InfoIcon/><span>{d.limit}</span></p></article>)}</div>
  <p className="homeSmall homeDevicesNote">Beispielgeräte, kein festes Set. <Link href="/shop">Alle Produkte im Shop</Link></p>
 </div></section>

 <section className="homeSection" aria-labelledby="steps-title"><div className="homeWrap">
  <div className="homeHeading"><h2 id="steps-title">Von deinem Grundriss zur Auswahl.</h2><p>Der Konfigurator führt dich Raum für Raum. Du siehst jederzeit, was du ausgewählt hast und was es kostet.</p></div>
  <ol className="homeSteps">{steps.map(([title,text],i)=><li key={title}><div className="homeStepNumber" aria-hidden="true"><span>{i+1}</span></div><h3>{title}</h3><p>{text}</p></li>)}</ol>
  <div className="homeStepsAction"><Link className="homeButton isInk" href="/konfigurator">Anlage planen</Link><p>Unverbindlich. Du bestellst erst, wenn du deine Auswahl bestätigst.</p></div>
 </div></section>

 <section className="homeSection isWhite" aria-labelledby="promises-title"><div className="homeWrap">
  <div className="homeHeading"><h2 id="promises-title">Klare Zusagen statt großer Sicherheitsversprechen.</h2></div>
  <div className="homeColumns">
   <div><h3>Darauf kannst du dich verlassen</h3><ul className="homePoints">{promises.map(p=><li key={p.title}><CheckIcon/><div><strong>{p.title}</strong><p>{p.text}</p><Link href={p.href}>{p.link}</Link></div></li>)}</ul></div>
   <div><h3>Was wir bewusst nicht versprechen</h3><ul className="homePoints isMuted">{limits.map(([title,text])=><li key={title}><DashIcon/><div><strong>{title}</strong><p>{text}</p></div></li>)}</ul></div>
  </div>
 </div></section>

 <section className="homeSection homeMontage homeNight" aria-labelledby="montage-title"><div className="homeWrap homeMontageGrid">
  <div><h2 id="montage-title">Montage in Hamburg und Umgebung.</h2><p>Du kannst selbst montieren oder die Installation separat anfragen. Wir prüfen Standort und Umfang, bevor wir einen Termin oder Preis zusagen.</p></div>
  <div className="homePrice"><p className="homePriceValue">349 €</p><p>brutto als aktueller Preisansatz, nach Prüfung von Standort und Umfang. Kein automatisch gebuchter Termin.</p><Link className="homeButton isLight" href="/montage-hamburg">Montage anfragen</Link></div>
 </div></section>

 <section className="homeSection" aria-labelledby="faq-title"><div className="homeWrap">
  <div className="homeHeading"><h2 id="faq-title">Häufige Fragen</h2></div>
  <div className="homeFaq">{questions.map(([question,answer])=><details key={question}><summary>{question}<PlusIcon/></summary><p>{answer}</p></details>)}</div>
  <div className="homeClosing"><div><h2>Plane deine Anlage in Ruhe.</h2><p>Bei besonderen Grundrissen, Haustieren oder einer vorhandenen Anlage beraten wir dich vor dem Kauf.</p></div><div className="homeActions"><Link className="homeButton isInk" href="/konfigurator">Anlage planen</Link><Link className="homeButton isLine" href="/kontakt">Beratung anfragen</Link></div></div>
 </div></section>
</main>}
