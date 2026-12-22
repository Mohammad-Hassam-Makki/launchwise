import {defaultWeights,stages,keys} from './finance.js';
export const STORAGE='launchwise.v1';
const now=()=>new Date().toISOString();
export function makeIdea(name='',category=''){
 return {id:crypto.randomUUID(),name,category,problem:'',solution:'',customers:'',usp:'',investment:0,notes:'',createdAt:now(),updatedAt:now(),ratings:Object.fromEntries(keys.map(k=>[k,null])),stages:stages.map(()=>({status:'Not Started',notes:'',completedAt:''})),pricing:{fixed:0,variable:0,quantity:100,markup:30,competitor:0,custom:''},checklist:{internal:{},external:{}},distribution:{type:'',reason:'',channels:''}};
}
export function demo(){
 const a=makeIdea('HostelMate Desk','Furniture');Object.assign(a,{problem:'Many hostel students lack space for a study desk and chair, so they study on beds.',solution:'A portable, foldable, adjustable study workstation for hostel beds and small rooms.',customers:'University students, hostel residents, freelancers and small-apartment dwellers',usp:'Bed-friendly adjustable platform with foldable legs, phone holder, cable routing, removable organizer, compact storage and detachable light.',investment:50000,notes:'Illustrative assumptions only; validate demand and supplier quotes before launch.',ratings:{demand:9,profit:8,feasibility:8,innovation:8,advantage:8},pricing:{fixed:50000,variable:1500,quantity:100,markup:30,competitor:2800,custom:''}});
 const others=[['RefillLoop Bottles','Sustainability','Students spend repeatedly on disposable water bottles.','A reusable bottle with campus refill station map.'],['QuietPod Panels','Home & Living','Shared rooms make private calls and study difficult.','Foldable desk privacy and acoustic panels.'],['FreshBox Mini','Food Storage','Hostel residents struggle to keep snacks organized and fresh.','Stackable sealed food containers sized for dorm shelves.']];
 const ideas=[a,...others.map(([name,category,problem,solution],i)=>{let x=makeIdea(name,category);Object.assign(x,{problem,solution,customers:'Students and young professionals',usp:solution,investment:[30000,70000,25000][i],ratings:[{demand:8,profit:7,feasibility:9,innovation:7,advantage:6},{demand:7,profit:7,feasibility:6,innovation:8,advantage:7},{demand:7,profit:8,feasibility:9,innovation:5,advantage:6}][i]});return x})];
 return {version:1,activeId:a.id,weights:{...defaultWeights},ideas,theme:'light'};
}
export function empty(){return {version:1,activeId:null,weights:{...defaultWeights},ideas:[],theme:'light'}}
export function normalize(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.ideas)||typeof raw.weights!=='object'||typeof raw.theme!=='string')throw Error('Unsupported data file');
 const ids=new Set();for(const x of raw.ideas){if(!x||typeof x.id!=='string'||!x.id||ids.has(x.id)||['name','category','problem','solution','customers','usp','notes'].some(k=>typeof x[k]!=='string')||!Array.isArray(x.stages)||x.stages.length!==7||!x.pricing||!x.ratings||!x.checklist||!x.distribution)throw Error('Invalid product data');ids.add(x.id)}
 if(raw.activeId!==null&&!ids.has(raw.activeId))throw Error('Invalid active product');return raw;
}
export function load(){try{let raw=localStorage.getItem(STORAGE);return raw?normalize(JSON.parse(raw)):demo()}catch(e){console.warn('Storage could not be restored',e);return empty()}}
export function save(state){try{localStorage.setItem(STORAGE,JSON.stringify(state));return true}catch(e){console.warn('Storage write failed',e);return false}}
