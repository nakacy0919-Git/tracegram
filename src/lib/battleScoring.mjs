export function tracePoints({elapsedMs,combo=0,first=true,tokens=1}){const seconds=Math.max(0,elapsedMs)/1000;const allowance=Math.min(12,4+Math.max(1,tokens)*0.65);const speed=first?Math.max(0,Math.round(500*(1-seconds/allowance)/50)*50):0;const streak=first?Math.min(500,Math.max(0,combo)*100):0;const base=first?1000:600;return {base,speed,streak,total:base+speed+streak};}
export function readingPoints(accuracy){return Number.isFinite(accuracy)&&accuracy>=100?300:Number.isFinite(accuracy)&&accuracy>=90?200:Number.isFinite(accuracy)&&accuracy>=80?100:0;}
export const WRONG_PENALTY=200;
