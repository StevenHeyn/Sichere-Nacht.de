// Weekly theme calendar, independent of price history and deployment.
const day=86400000;
export function weeklyCampaign(now=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const part=(type:string)=>Number(parts.find(p=>p.type===type)?.value);
 const local=Date.UTC(part('year'),part('month')-1,part('day'));
 const monday=local-((new Date(local).getUTCDay()+6)%7)*day;
 const sunday=monday+6*day;
 const includes=(d:number)=>d>=monday&&d<=sunday;
 let name='';
 for(const y of [new Date(monday).getUTCFullYear(),new Date(sunday).getUTCFullYear()]){
 const fixed=[[1,1,'Neujahrs-Deal'],[2,14,'Valentins-Deal'],[10,31,'Halloween-Deal'],[12,6,'Nikolaus-Deal'],[12,24,'Weihnachts-Deal'],[12,31,'Silvester-Deal']] as const;
 for(const [m,d,label] of fixed)if(!name&&includes(Date.UTC(y,m-1,d)))name=label;
 const nov=Date.UTC(y,10,1);const black=nov+((4-new Date(nov).getUTCDay()+7)%7+22)*day;
 if(!name&&includes(black))name='Black-Deal';
 const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),v=h+l-7*m+114;
 if(!name&&includes(Date.UTC(y,Math.floor(v/31)-1,v%31+1)))name='Oster-Deal';
 }
 const month=new Date(monday).getUTCMonth();
 const labels=month===11?['Winter-Deal','Advents-Deal']:month<2?['Winter-Deal','Sicherheits-Deal']:month<5?['Frühlings-Deal','Zuhause-Deal']:month<8?['Sommer-Deal','Urlaubs-Deal']:['Herbst-Deal','Sicherheits-Deal'];
 const week=Math.floor(monday/(7*day));
 return {id:new Date(monday).toISOString().slice(0,10),name:name||labels[((week%2)+2)%2],end:new Intl.DateTimeFormat('de-DE',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(sunday))};
}

// Actual selling price, rounded once per unit; no claim about historical prices.
export function sellingPrice(cents:number){return Number.isSafeInteger(cents)&&cents>0?Math.max(1,Math.round(cents*90/100)):cents;}
