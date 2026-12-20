const YD=0.9144,LB=453.59237,OZ=28.349523125,DR=OZ/16,GR=0.06479891;
const S=[
{n:"Tex",u:"g/km",t:"d",k:1},
{n:"Denier",u:"g/9,000 m",t:"d",k:9},
{n:"Decitex",u:"g/10,000 m",t:"d",k:10},
{n:"Ktex",u:"kg/km",t:"d",k:.001},
{n:"Metric (Nm)",u:"km/kg",t:"i",L:1000/YD,M:1000},
{n:"English cotton (Ne)",u:"840 yd hank/lb",t:"i",L:840,M:LB},
{n:"Worsted",u:"560 yd hank/lb",t:"i",L:560,M:LB},
{n:"Jute (spyndle)",u:"lb/14,400 yd (spyndle)",t:"d",k:14400*YD/1000/LB},
{n:"Linen lea (wet or dry spun)",u:"300 yd lea/lb",t:"i",L:300,M:LB},
{n:"Woollen (American run)",u:"100 yd/oz",t:"i",L:100,M:OZ},
{n:"Spun silk",u:"840 yd/lb",t:"i",L:840,M:LB},
{n:"French cotton (Nf)",u:"1000 m hank/500 g",t:"i",L:1000/YD,M:500},
{n:"Grex",u:"g/10,000 m",t:"d",k:10},
{n:"Millitex",u:"mg/km",t:"d",k:1000},
{n:"Sliver or roving",u:"grain/yd",t:"d",k:YD/1000/GR},
];
S.forEach(s=>{if(s.t==="i")s.k=s.M*1000/(s.L*YD)});
const DIR={"Tex":[1000,1],"Denier":[9000,1],"Decitex":[10000,1],"Ktex":[1000,1000],"Jute (spyndle)":[14400*YD,LB],"Grex":[10000,1],"Millitex":[1000,.001],"Sliver or roving":[YD,GR]};
S.forEach(s=>{if(s.t==="i"){s.l=s.L*YD;s.w=s.M}else{s.l=DIR[s.n][0];s.w=DIR[s.n][1]}});
const LU={m:1,yd:YD},WU={g:1,kg:1000,mg:.001,lb:LB,oz:OZ,dram:DR,grain:GR};
const MET=["Tex","Denier","Decitex","Ktex","Millitex","Grex","Metric (Nm)","French cotton (Nf)"];
const DW={"Ktex":"kg","Millitex":"mg","Woollen (US grain)":"grain","Sliver or roving":"grain","Silk dram":"dram","Jute (spyndle)":"lb","Woollen (Aberdeen)":"lb","Poumar":"lb"};
S.forEach(s=>{s.lu=MET.includes(s.n)?"m":"yd";s.wu=DW[s.n]||(s.t==="d"?"g":(s.M===1000?"kg":s.M===500?"g":Math.abs(s.M/LB-Math.round(s.M/LB))<1e-9?"lb":Math.abs(s.M-DR)<1e-9?"dram":"oz"));s.lv=s.l/LU[s.lu];s.wv=s.w/WU[s.wu]});
S.forEach(s=>{s.same=S.filter(o=>o!==s&&o.t===s.t&&Math.abs(o.k-s.k)/s.k<1e-9).map(o=>o.n)});
const ORD=["English cotton (Ne)","Tex","Denier","Decitex","Metric (Nm)","Jute (spyndle)"],OTH=["Worsted","Linen lea (wet or dry spun)","Millitex","Ktex","Grex","French cotton (Nf)","Spun silk"];
const grp=s=>ORD.includes(s.n)?0:OTH.includes(s.n)?1:2,pos=s=>grp(s)===0?ORD.indexOf(s.n):grp(s)===1?OTH.indexOf(s.n):0;
S.sort((a,b)=>grp(a)-grp(b)||pos(a)-pos(b));
