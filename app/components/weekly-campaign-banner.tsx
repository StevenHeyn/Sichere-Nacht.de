'use client';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {weeklyCampaign} from '../../lib/weekly-campaign';
// Only present a campaign once its actual pricing and reference-price evidence are approved.
// The calendar alone must never advertise an unimplemented discount.
export default function WeeklyCampaignBanner(){
 const path=usePathname();
 const [campaign,setCampaign]=useState<ReturnType<typeof weeklyCampaign>|null>(null);
 useEffect(()=>{const refresh=()=>setCampaign(weeklyCampaign());refresh();const id=setInterval(refresh,30000);return()=>clearInterval(id)},[]);
 if(!campaign||!['/','/shop','/konfigurator','/warenkorb'].some(p=>path===p||(p==='/shop'&&path.startsWith('/shop/'))))return null;
 return <aside aria-label="Aktuelle Themenwoche" style={{background:'#132b29',color:'#fff',textAlign:'center',padding:'12px 16px',lineHeight:1.5}}><strong>{campaign.name.replace(/-Deal$/,'-Woche')}</strong> · {campaign.end}, 23:59 Uhr: Ende des Wochenthemas. <span>Aktuelle Gerätepreise im Shop entdecken.</span></aside>;
}
