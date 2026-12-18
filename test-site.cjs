const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const map=new Map(),elements=new Map();
const localStorage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)};
function element(){return {innerHTML:'',textContent:'',style:{},open:false,classList:{contains:()=>false,toggle(){}},showModal(){this.open=true},close(){this.open=false},focus(){}}}
const document={querySelector(s){if(!elements.has(s))elements.set(s,element());return elements.get(s)},querySelectorAll(){return []},addEventListener(){}};
const ctx=vm.createContext({localStorage,document,window:{scrollTo(){}},crypto:crypto.webcrypto,console,Intl,Date,Math,Number,String,Object,Array,JSON,setTimeout,clearTimeout,setInterval,clearInterval});
for(let file of ['store.js','app.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
setImmediate(async()=>{try{
 await run(`api('register','POST',{name:'Test Student'})`);
 await run(`api('entries/courses','POST',{name:'Calculus',credits:4})`);
 await run(`api('entries/tasks','POST',{title:'Exam',course:'1',due:'2027-01-10',status:'To do',score:80,max_score:100})`);
 await run(`api('groups','POST',{name:'Study circle'})`);
 await run(`api('groups/3/posts','POST',{body:'Hello'})`);
 run(`user={name:'Test Student'};data=cloneStore(workspace.data);groups=cloneStore(workspace.groups)`);
 for(let name of ['Dashboard','Courses','Assignments','Calendar','Grades','Degree planner','Notes','Focus studio','Budget','Career studio','Study groups','Syllabus import']){run(`view=${JSON.stringify(name)};shell()`);assert.ok(document.querySelector('#content').innerHTML.length>50,name)}
 assert.equal(run(`workspace.groups[0].posts[0].body`),'Hello');
 let parsed=await run(`api('syllabus','POST',{text:'Exam 01/10/2027'})`);assert.equal(parsed.candidates[0].due,'2027-01-10');
 assert.ok(map.has('campusos.workspace.v1'));console.log('Static site workflows and 12 views passed');
 }catch(e){console.error(e);process.exitCode=1}});
