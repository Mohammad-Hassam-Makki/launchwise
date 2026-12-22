export const keys=['demand','profit','feasibility','innovation','advantage'];
export const labels=['Market Demand','Profitability','Technical Feasibility','Innovation','Competitive Advantage'];
export const defaultWeights={demand:30,profit:25,feasibility:20,innovation:15,advantage:10};
export const stages=['Idea Generation','Screening','Concept Development','Commercial Feasibility','Product Development','Test Marketing','Commercialization'];
export const internal=['Production costs','Marketing objectives','Company resources','Desired profit','Product positioning','Marketing strategy','Product quality','Organizational objectives'];
export const external=['Market demand','Competitor pricing','Economic conditions','Government regulations','Customer purchasing power','Supplier price fluctuations','Market competition','Customer perception'];
export function validWeights(w){return keys.every(k=>Number.isInteger(+w[k])&&+w[k]>=0&&+w[k]<=100)&&keys.reduce((s,k)=>s+(+w[k]),0)===100}
export function score(idea,w){if(!validWeights(w)||!keys.every(k=>Number.isInteger(+idea.ratings?.[k])&&+idea.ratings[k]>=1&&+idea.ratings[k]<=10))return null;return keys.reduce((s,k)=>s+idea.ratings[k]*w[k],0)/100}
export function ranking(ideas,w){const sorted=ideas.map(idea=>({idea,score:score(idea,w)})).filter(x=>x.score!==null).sort((a,b)=>b.score-a.score);return sorted.reduce((out,x,i)=>{out.push({...x,rank:i&&Math.abs(x.score-sorted[i-1].score)<1e-9?out[i-1].rank:i+1});return out},[])}
export function progress(idea){return (idea.stages||[]).filter(s=>s.status==='Completed').length/stages.length*100}
export function checklistProgress(idea){const c=idea.checklist||{};return [...internal.map(k=>c.internal?.[k]),...external.map(k=>c.external?.[k])].filter(x=>x?.checked).length/16*100}
export function financial(p={}){
 const vals=['fixed','variable','quantity','markup','competitor'].map(k=>p[k]);
 if(vals.some(v=>v===''||v===null||v===undefined||!Number.isFinite(+v))||+p.fixed<0||+p.variable<0||+p.quantity<=0||+p.markup<0||+p.competitor<0)return {valid:false};
 const [fixed,variable,quantity,markup,competitor]=vals.map(Number);
 const fixedPerUnit=fixed/quantity,totalPerUnit=variable+fixedPerUnit,recommended=totalPerUnit*(1+markup/100);
 const custom=p.custom===''||p.custom===null||p.custom===undefined?null:+p.custom;
 if(custom!==null&&(!Number.isFinite(custom)||custom<0))return {valid:false};
 const price=custom??recommended,revenue=price*quantity,cost=fixed+variable*quantity,profit=revenue-cost,margin=revenue>0?profit/revenue*100:null,contribution=price-variable;
 const exact=contribution>0?fixed/contribution:null,minimum=exact===null?null:Math.ceil(exact),breakEvenRevenue=exact===null?null:exact*price;
 const result={valid:true,fixed,variable,quantity,markup,competitor,fixedPerUnit,totalPerUnit,recommended,price,revenue,cost,profit,margin,contribution,exact,minimum,breakEvenRevenue,safety:exact===null?null:quantity-exact,difference:price-competitor,percentDifference:competitor>0?(price-competitor)/competitor*100:null};
 if(Object.values(result).some(v=>typeof v==='number'&&!Number.isFinite(v)))return {valid:false};
 return result;
}
export const money=n=>n===null||n===undefined||!Number.isFinite(n)?'—':new Intl.NumberFormat('en-PK',{style:'currency',currency:'PKR',maximumFractionDigits:0}).format(n);
export const num=(n,d=1)=>n===null||n===undefined||!Number.isFinite(n)?'—':new Intl.NumberFormat('en-PK',{maximumFractionDigits:d}).format(n);
