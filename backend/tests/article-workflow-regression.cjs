const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {stripTypeScriptTypes}=require('node:module');
const source=process.env.ARTICLE_SERVICE_PATH || require('node:path').resolve(__dirname,'../src/services/ArticleService.ts');
function setup(n=3,decision='approved'){
 const records=new Map(); let createdUsers=0,updates=0,consensusCalls=0;
 class Article{
  constructor(obj){Object.assign(this,{validations:[],completedValidations:0},obj);}
  async save(){records.set(this.id,this)}
  toJSON(){return {...this}}
  static async findOne({id}){return records.get(id)}
  static find(){return {select(){return this},limit(){return Promise.resolve([])}}}
 }
 const author={type:'human',reputation:{articlesSubmitted:0,articlesPublished:0},save:async()=>{}};
 const validators=Array.from({length:n},(_,i)=>({id:'synthetic_'+i,toJSON(){return {id:this.id}}}));
 class User{
  constructor(x){Object.assign(this,x);createdUsers++}
  toJSON(){return {...this}}
  async save(){}
  static async findOne(){return author}
  static find(){return {limit:async()=>validators}}
  static async updateOne(){updates++}
 }
 class AIValidator{
  async preFilterCheck(){return {passed:true,scores:{overall:1},issues:[]}}
  async performConsensusValidation(_,vs){consensusCalls++;return {consensus:decision,confidence:100,validations:vs.map(v=>({validatorId:v.id,result:decision,comments:'heuristic'}))}}
  calculateQualityScores(){return {overall:1}}
 }
 class MeritocracyEngine{canPublish(){return true} initializeAiProfile(){return {}} updateAfterValidation(){return {}}}
 // Strip imports and exports only to inject deterministic test doubles. Execute actual service method bodies.
 let ts=fs.readFileSync(source,'utf8').replace(/^import[\s\S]*?;\n/gm,'').replace(/^export default ArticleService;$/m,'').replace(/^export class /m,'class ');
 let code=stripTypeScriptTypes(ts)+'\nArticleService;';
 const Class=vm.runInNewContext(code,{Article,User,AIValidator,MeritocracyEngine,Date,Math});
 return {service:new Class(),records,stats:()=>({createdUsers,updates,consensusCalls})};
}
async function create(s){const r=await s.createArticle({authorId:'ficticio',content:'dados sinteticos'});assert.equal(r.success,true);return r.data.id;}
test('create produces draft, then submit works',async()=>{
 const {service:s,records:r}=setup();const id=await create(s);assert.equal(r.get(id).status,'draft');const result=await s.submitForValidation(id);assert.equal(result.success,true);assert.equal(r.get(id).status,'under_review');
});
for(const decision of ['approved','rejected','revision_required'])test('heuristic '+decision+' does not decide publication',async()=>{
 const {service:s,records:r,stats}=setup(3,decision);const id=await create(s);
 // pre-existing draft isolates review logic from creation defect
 r.get(id).status='draft';const result=await s.submitForValidation(id);assert.equal(result.success,true);assert.equal(r.get(id).status,'under_review');assert.equal(r.get(id).completedValidations,0);assert.equal(r.get(id).validations.length,3);assert.ok(r.get(id).validations.every(v=>v.result==='pending'));assert.equal(stats().updates,0);
 const pub=await s.publishArticle(id);assert.equal(pub.success,false);
});
test('insufficient profiles do not fabricate validators',async()=>{
 const {service:s,records:r,stats}=setup(1);const id=await create(s);r.get(id).status='draft';assert.equal((await s.submitForValidation(id)).success,true);assert.equal(r.get(id).status,'under_review');assert.equal(stats().createdUsers,0);assert.equal(stats().consensusCalls,0);
});
