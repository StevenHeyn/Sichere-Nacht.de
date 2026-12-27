'use client';
import {useEffect} from 'react';
/** Startet die Mikro-Animationen erst nach der Hydration, damit React keine fremden Attribute vorfindet. */
export default function MikroStart(){
 useEffect(()=>{void import('../../lib/mikro').then(()=>globalThis.mikro?.({
  magnet:'.qualityHero .button,.contactBand .button',
  kippen:'.qualityProduct,.bundleGrid>*,.audienceCard',
  pillen:[{box:'.kindGrid',tab:':scope > button',an:'[aria-pressed=true]',farbe:'#75e4b0'}],
  fortschritt:'form button[type=submit],.planAside .button',
  menues:'.qualityLinks.isOpen',
 }))},[]);
 return null;
}
