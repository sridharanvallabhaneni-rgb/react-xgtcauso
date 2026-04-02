import React, { useState, useEffect, useMemo, Fragment, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from "recharts";
import { LayoutDashboard, Activity, Globe2, Compass, Terminal, ChevronRight, ChevronLeft, Bell, Clock, ArrowUpRight, ArrowDownRight, AlertTriangle, X, Send, Building2, Users, Network, Shield, Radio, Eye, Zap, Target, Sparkles, Sliders, BarChart3, ArrowRight, Brain, GitBranch, Link2, Mic, MicOff, Phone, Mail, Database } from "lucide-react";

// ═══ DUAL THEME ═══
var CL={bg:"#F3F1EA",bgC:"#FFFFFF",bgP:"#F5EFD9",acc:"#837053",accOff:"#DBCAB0",accDk:"#5C4D38",ink:"#1B1911",h1:"#3D3826",sub:"#504F4C",inv:"#F3F1EA",sb:"#E8E2D5",err:"#8B4A3A",warn:"#9A7040",ok:"#4A7A54",info:"#5A7090",dec:"#8B3A3A",brd:"#DBCAB0",brdLt:"#E8E2D5",biG:"#D4AF37",biS:"#8B9A6B",cE:"#5A7090",cF:"#4A7A54",cH:"#8B9A6B",cTr:"#837053",cFn:"#D4AF37",cR:"#C9A86C",cM:"#504F4C",cI:"#B8A88A",sL:"rgba(131,112,83,0.08)",sH:"rgba(131,112,83,0.18)",glow:"rgba(212,175,55,0.12)"};
var CD={bg:"#0A0908",bgC:"#141210",bgP:"#1A1714",acc:"#C4A265",accOff:"#3A3428",accDk:"#8A7550",ink:"#EDE8DC",h1:"#F5F0E5",sub:"#706858",inv:"#0A0908",sb:"#0E0D0A",err:"#D06050",warn:"#D4A030",ok:"#5EB06A",info:"#7AAFDD",dec:"#D06050",brd:"#252118",brdLt:"#1E1B15",biG:"#E8C560",biS:"#8BAA5A",cE:"#7AAFDD",cF:"#5EB06A",cH:"#8BAA5A",cTr:"#C4A265",cFn:"#E8C560",cR:"#D4A870",cM:"#8A8070",cI:"#B8A878",sL:"rgba(196,162,101,0.04)",sH:"rgba(196,162,101,0.12)",glow:"rgba(232,197,96,0.15)"};
var C=CL;
var pf=function(v){return v>=4.5?C.biG:v>=3.5?C.biS:v>=2.5?"#B8A88A":"#C9A86C"};
var hC=function(s){return{healthy:C.ok,watch:C.warn,risk:C.err}[s]||C.info};
var cC=function(c){return{"Energy & Utilities":C.cE,"Food & Agriculture":C.cF,"Healthcare & Life Sciences":C.cH,"Transport & Logistics":C.cTr,"Financial Services":C.cFn,"Real Estate":C.cR,"Sustainable Manufacturing":C.cM,"Infrastructure & Other":C.cI}[c]||C.acc};
var fm=function(n){return n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?(n/1e3).toFixed(0)+"K":String(Math.round(n))};
var ae=function(n){return"AED "+fm(Math.abs(n))};
var DM={fontFamily:"Tahoma,Geneva,sans-serif"};

// ═══ DATA ═══
var CO=[
{id:"taqa",n:"TAQA",cl:"Energy & Utilities",rv:57e9,eb:19.4e9,hl:"healthy",sc:4.4,cxo:"Jasim Al Marzouqi",cxoR:"Group CEO",feeds:1423},
{id:"enec",n:"ENEC",cl:"Energy & Utilities",rv:8.2e9,eb:3.1e9,hl:"healthy",sc:4.6,cxo:"Mohamed Al Hammadi",cxoR:"CEO",feeds:892},
{id:"ewec",n:"EWEC",cl:"Energy & Utilities",rv:12.5e9,eb:4.8e9,hl:"healthy",sc:4.1,cxo:"Othman Al Ali",cxoR:"CEO",feeds:678},
{id:"silal",n:"Silal",cl:"Food & Agriculture",rv:4.2e9,eb:0.6e9,hl:"watch",sc:3.1,cxo:"Jamal Al Dhaheri",cxoR:"CEO",feeds:534},
{id:"agthia",n:"Agthia",cl:"Food & Agriculture",rv:9e9,eb:1.4e9,hl:"healthy",sc:3.8,cxo:"Alan Smith",cxoR:"CEO",feeds:612},
{id:"aldahra",n:"Al Dahra",cl:"Food & Agriculture",rv:14.5e9,eb:2.1e9,hl:"watch",sc:3.2,cxo:"Khedaim Al Darei",cxoR:"MD",feeds:445},
{id:"purehealth",n:"PureHealth",cl:"Healthcare & Life Sciences",rv:27e9,eb:5.4e9,hl:"healthy",sc:4.3,cxo:"Farhan Malik",cxoR:"Group CEO",feeds:2840},
{id:"adports",n:"AD Ports",cl:"Transport & Logistics",rv:21e9,eb:7.2e9,hl:"healthy",sc:4.5,cxo:"Mohamed Al Jaber",cxoR:"Group CEO",feeds:1847},
{id:"etihad",n:"Etihad",cl:"Transport & Logistics",rv:28e9,eb:4.8e9,hl:"risk",sc:2.8,cxo:"Antonoaldo Neves",cxoR:"Group CEO",feeds:2134},
{id:"etihadrail",n:"Etihad Rail",cl:"Transport & Logistics",rv:3.2e9,eb:0.8e9,hl:"healthy",sc:4.2,cxo:"Shadi Malak",cxoR:"CEO",feeds:567},
{id:"aramex",n:"Aramex",cl:"Transport & Logistics",rv:6.4e9,eb:0.9e9,hl:"watch",sc:3.0,cxo:"Othman Aljeda",cxoR:"CEO",feeds:723},
{id:"wio",n:"Wio Bank",cl:"Financial Services",rv:1.2e9,eb:0.2e9,hl:"watch",sc:2.9,cxo:"Jay Jhaveri",cxoR:"CEO",feeds:456},
{id:"lulu",n:"LuLu",cl:"Financial Services",rv:170e9,eb:8.5e9,hl:"healthy",sc:4.0,cxo:"Saifee Rupawala",cxoR:"CEO",feeds:3200},
{id:"modon",n:"Modon",cl:"Real Estate",rv:11e9,eb:3.2e9,hl:"healthy",sc:4.1,cxo:"Ahmed Al Khateri",cxoR:"CEO",feeds:389},
{id:"esi",n:"Emirates Steel",cl:"Sustainable Manufacturing",rv:13e9,eb:2.8e9,hl:"watch",sc:2.8,cxo:"Saeed Al Remeithi",cxoR:"CEO",feeds:1124},
{id:"kezad",n:"KEZAD",cl:"Infrastructure & Other",rv:4.5e9,eb:1.8e9,hl:"healthy",sc:4.3,cxo:"Mohamed Al Khadar",cxoR:"CEO",feeds:445},
{id:"musanada",n:"Musanada",cl:"Infrastructure & Other",rv:8.2e9,eb:1.2e9,hl:"healthy",sc:3.6,cxo:"Ali Al Kaabi",cxoR:"CEO",feeds:678},
{id:"mclaren",n:"McLaren",cl:"Infrastructure & Other",rv:3.8e9,eb:0.5e9,hl:"risk",sc:2.5,cxo:"Michael Leiters",cxoR:"CEO",feeds:312},
];

// Entity deep-dive data
var ED={adports:{feeds:[
{cat:"Vessel",fid:"VP-001",name:"MV Orient Star berthing delay",val:"+4.2hrs",st:"alert",ts:"12 min ago",dtl:"Berth 7A congestion. 3 vessels queued."},
{cat:"Vessel",fid:"VP-002",name:"Cosco Harmony ETA",val:"On time",st:"ok",ts:"18 min ago",dtl:"ETA 14:30. 2,400 TEU. Pre-clearance done."},
{cat:"Vessel",fid:"VP-003",name:"MSC Lorena draft check",val:"14.2m",st:"ok",ts:"25 min ago",dtl:"Within 16m limit. Channel clear."},
{cat:"Vessel",fid:"VP-004",name:"CMA CGM Marco Polo discharge",val:"68%",st:"ok",ts:"32 min ago",dtl:"1,800 of 2,640 containers lifted."},
{cat:"Terminal",fid:"TO-001",name:"T4 crane utilization",val:"94.2%",st:"ok",ts:"3 min ago",dtl:"8/8 STS cranes. Cycle 28.4s."},
{cat:"Terminal",fid:"TO-002",name:"Container dwell time",val:"2.8 days",st:"ok",ts:"8 min ago",dtl:"Down from 3.4 last month."},
{cat:"Terminal",fid:"TO-003",name:"Yard occupancy T4",val:"78%",st:"watch",ts:"5 min ago",dtl:"Approaching 80% threshold."},
{cat:"Terminal",fid:"TO-004",name:"Reefer plug utilization",val:"72%",st:"ok",ts:"14 min ago",dtl:"312 of 432 plugs active."},
{cat:"Terminal",fid:"TO-005",name:"RTG crane availability",val:"88%",st:"ok",ts:"6 min ago",dtl:"22 of 25 operational. 3 in PM."},
{cat:"Gate",fid:"GT-001",name:"Truck turnaround time",val:"38 min",st:"ok",ts:"2 min ago",dtl:"Target 45. RFID -22%."},
{cat:"Gate",fid:"GT-002",name:"Gate queue length",val:"12 trucks",st:"ok",ts:"4 min ago",dtl:"Normal. Peak at 06:00 was 34."},
{cat:"Customs",fid:"CU-001",name:"Digital pre-clearance rate",val:"82%",st:"ok",ts:"15 min ago",dtl:"Target 85%. Up from 76% in Jan."},
{cat:"Customs",fid:"CU-002",name:"Physical inspection queue",val:"6 containers",st:"ok",ts:"20 min ago",dtl:"Average wait 2.1hrs."},
{cat:"Safety",fid:"SF-001",name:"Near-miss Berth 3",val:"Logged",st:"alert",ts:"42 min ago",dtl:"Spreader proximity alert. No injury."},
{cat:"Safety",fid:"SF-002",name:"HSE incident rate (MTD)",val:"0.08",st:"ok",ts:"1d ago",dtl:"Industry best. Zero LTI."},
{cat:"Energy",fid:"EN-001",name:"Shore power utilization",val:"67%",st:"watch",ts:"20 min ago",dtl:"5 of 7 vessels on shore power."},
{cat:"Environmental",fid:"EV-001",name:"Emissions per TEU",val:"4.2 kg CO2",st:"ok",ts:"1h ago",dtl:"Below 5.0 target. Down 12% YoY."},
{cat:"Financial",fid:"FN-001",name:"Daily throughput revenue",val:"AED 18.2M",st:"ok",ts:"1h ago",dtl:"Above plan 16.8M. +12% YTD."},
{cat:"Financial",fid:"FN-002",name:"Demurrage collected",val:"AED 2.1M",st:"ok",ts:"2h ago",dtl:"Higher due to Berth 7A delays."},
{cat:"Financial",fid:"FN-003",name:"Capex burn rate",val:"AED 142M/mo",st:"ok",ts:"1d ago",dtl:"Within 5% of plan."}
],insights:[
{id:1,title:"T4 throughput outperforming plan by 40%",sev:"positive",dtl:"Cranes averaging 28.4s cycle vs 30s target. Chinese rerouted cargo now 18% of volume. Annualized throughput 4.2M TEU.",fids:["TO-001","TO-002","FN-001"],conf:96},
{id:2,title:"Yard congestion risk in 6-8 weeks without Phase 2",sev:"watch",dtl:"T4 at 78%, growing 3%/month from cargo growth. Overflow available via KEZAD bonded logistics.",fids:["TO-003","VP-001"],conf:88},
{id:3,title:"Vessel berthing delays increasing -- Berth 7A bottleneck",sev:"watch",dtl:"3 vessels queued for 7A. Pattern emerging on Tuesdays/Wednesdays. Reallocation to 9B recommended.",fids:["VP-001","VP-004"],conf:82},
{id:4,title:"Shore power below ESG target",sev:"medium",dtl:"67% vs 85% target. Two vessel classes incompatible. Retrofit incentive recommended.",fids:["EN-001","EV-001"],conf:79},
{id:5,title:"Digital customs clearance accelerating",sev:"positive",dtl:"82% pre-clearance up from 76% in January. On track for 90% by Q3 with new API.",fids:["CU-001","CU-002"],conf:91},
{id:6,title:"Gate efficiency exceeding target",sev:"positive",dtl:"38-min turnaround vs 45-min target. RFID pre-gate contributing 22% reduction. Morning peak managed.",fids:["GT-001","GT-002"],conf:94},
{id:7,title:"Reefer capacity approaching seasonal threshold",sev:"medium",dtl:"72% utilization. Summer fruit season will push to 90%+. Temporary plugs available from T2.",fids:["TO-004"],conf:76},
{id:8,title:"Revenue outperformance sustained -- structural not seasonal",sev:"positive",dtl:"5th consecutive month above plan. Demurrage uplift from congestion partially masks underlying trade shift.",fids:["FN-001","FN-002","FN-003"],conf:93},
{id:9,title:"Safety record at industry best -- zero LTI YTD",sev:"positive",dtl:"HSE rate 0.08. Near-miss on Berth 3 logged and under investigation. Culture metrics strong.",fids:["SF-001","SF-002"],conf:95},
{id:10,title:"Belt & Road cargo share growing 3% monthly -- structural shift confirmed",sev:"positive",dtl:"Chinese rerouted cargo accelerating. Not seasonal. Validates Phase 2 investment thesis.",fids:["VP-002","TO-001","FN-001"],conf:92}
],links:[{insight:"T4 outperforming",ext:"Belt & Road pivot (UNCTAD)",portfolio:["KEZAD -- zone demand surge","Etihad Rail -- last-mile freight"],soWhat:"Validates Phase 2 AED 5.2B."},{insight:"Yard congestion risk",ext:"Jebel Ali nearing capacity (S&P Maritime)",portfolio:["KEZAD -- bonded overflow available","Musanada -- yard expansion feasible"],soWhat:"Phase 2 now or lose structural window."}],actions:[{title:"Approve Phase 2 Expansion (AED 5.2B)",type:"Strategic",urg:"high",impact:"AED 8B revenue by 2028. +0.4pp GDP.",conf:94},{title:"Activate KEZAD overflow routing",type:"Tactical",urg:"medium",impact:"15% overflow in 30 days.",conf:91},{title:"Shore power retrofit incentive",type:"Operational",urg:"low",impact:"ESG to 85%. AED 40M.",conf:78}]},
etihad:{feeds:[
{cat:"Flight Ops",fid:"FL-001",name:"EY101 AUH-LHR delay",val:"+47 min",st:"alert",ts:"8 min ago",dtl:"Crew rest compliance. Reserve dispatched. 312 pax."},
{cat:"Flight Ops",fid:"FL-002",name:"EY455 AUH-RUH load factor",val:"62%",st:"alert",ts:"22 min ago",dtl:"Below 72% breakeven. 3rd week below."},
{cat:"Flight Ops",fid:"FL-003",name:"EY889 AUH-BKK load factor",val:"91%",st:"ok",ts:"15 min ago",dtl:"Premium cabin 96%. Revenue per seat +8%."},
{cat:"Flight Ops",fid:"FL-004",name:"EY19 AUH-JFK OTP",val:"On time",st:"ok",ts:"30 min ago",dtl:"Departed on schedule. 388 pax. 94% load."},
{cat:"Flight Ops",fid:"FL-005",name:"EY302 AUH-BAH load factor",val:"58%",st:"alert",ts:"45 min ago",dtl:"Below breakeven. Air Arabia competing."},
{cat:"Revenue",fid:"RM-001",name:"GCC yield index",val:"-8.2%",st:"alert",ts:"1h ago",dtl:"Compression across RUH, JED, DOH routes."},
{cat:"Revenue",fid:"RM-002",name:"30-day booking pace",val:"-4.1% PY",st:"watch",ts:"2h ago",dtl:"Economy GCC softening. Business holding."},
{cat:"Revenue",fid:"RM-003",name:"Premium cabin revenue",val:"+6.2% PY",st:"ok",ts:"3h ago",dtl:"First and Business strong on long-haul."},
{cat:"Fuel",fid:"FU-001",name:"Hedge position",val:"38%",st:"alert",ts:"3h ago",dtl:"Target 65%. Murban $77.85. Contango open."},
{cat:"Fuel",fid:"FU-002",name:"Daily fuel burn",val:"4,280t",st:"ok",ts:"1h ago",dtl:"Within plan. Fleet efficiency +1.2% YoY."},
{cat:"MRO",fid:"MR-001",name:"A380 engine #2 vibration",val:"Elevated",st:"watch",ts:"4h ago",dtl:"Trend monitoring. Within limits. Inspection moved up."},
{cat:"MRO",fid:"MR-002",name:"787 fleet availability",val:"92%",st:"ok",ts:"2h ago",dtl:"11 of 12 aircraft. 1 in C-check."},
{cat:"Customer",fid:"CX-001",name:"NPS daily",val:"38",st:"alert",ts:"6h ago",dtl:"Down from 44. Delay complaints + price sensitivity."},
{cat:"Customer",fid:"CX-002",name:"Lounge satisfaction",val:"4.3/5",st:"ok",ts:"1d ago",dtl:"Above target. New F&B menu positive."},
{cat:"Network",fid:"NW-001",name:"AUH-DOH profitability",val:"-2.1M/mo",st:"alert",ts:"1d ago",dtl:"Loss-making 4th month. Air Arabia head-to-head."},
{cat:"Network",fid:"NW-002",name:"AUH-DEL profitability",val:"+8.4M/mo",st:"ok",ts:"1d ago",dtl:"Strong demand. Premium upgrade 18%."},
{cat:"Network",fid:"NW-003",name:"New route pipeline",val:"3 routes",st:"ok",ts:"2d ago",dtl:"AUH-OSL, AUH-BCN, AUH-NRT under evaluation."},
{cat:"Crew",fid:"CR-001",name:"Pilot utilization",val:"78 hrs/mo",st:"ok",ts:"1d ago",dtl:"Within limits. Reserve pool adequate."},
{cat:"Financial",fid:"FN-001",name:"March EBITDA flash",val:"-24%",st:"alert",ts:"2h ago",dtl:"AED 420M below plan. Third consecutive miss."},
{cat:"Financial",fid:"FN-002",name:"Cash position",val:"AED 8.2B",st:"ok",ts:"1d ago",dtl:"6 months runway. No liquidity concern."}
],insights:[
{id:1,title:"GCC yield collapse -- 4 routes below breakeven",sev:"critical",dtl:"RUH, JED, DOH, BAH all below threshold. Combined loss AED 8.2M/month. Worsening 3%/week since LCC entry.",fids:["FL-002","RM-001","NW-001","FL-005"],conf:94},
{id:2,title:"Fuel hedge gap creates AED 800M Q2-Q4 exposure",sev:"urgent",dtl:"38% hedged vs 65% target. Contango offers 6-month lock at $76.20 via TAQA desk. Window narrowing.",fids:["FU-001","FU-002"],conf:91},
{id:3,title:"Hub connectivity at risk -- 2.4M connections threatened",sev:"critical",dtl:"4 GCC route suspensions would weaken 18 onward destinations. Long-haul also suffers from thin connecting feed.",fids:["NW-001","FL-002","RM-002"],conf:88},
{id:4,title:"Premium cabin revenue masking economy weakness",sev:"watch",dtl:"First and Business +6.2% while economy -4.1%. Mix shift unsustainable if long-haul feed weakens.",fids:["RM-003","RM-002"],conf:84},
{id:5,title:"NPS decline correlating with LCC entry -- brand risk",sev:"watch",dtl:"NPS 38 from 44 in 6 weeks. Driven by price comparison and delay frustration. Service not the issue.",fids:["CX-001","CX-002"],conf:81},
{id:6,title:"A380 engine monitoring -- proactive maintenance window",sev:"medium",dtl:"Engine #2 vibration trending. Not critical but inspection should advance to April vs May. No safety concern.",fids:["MR-001","MR-002"],conf:86},
{id:7,title:"AUH-LHR crew scheduling creating delay chain",sev:"watch",dtl:"3 delays this week from crew rest compliance. Reserve pool adequate but scheduling optimization needed.",fids:["FL-001","CR-001"],conf:78},
{id:8,title:"India routes strongest in network -- expansion opportunity",sev:"positive",dtl:"AUH-DEL +8.4M/mo, AUH-BKK 91%. India traffic robust. Consider AUH-BOM frequency increase.",fids:["NW-002","FL-003"],conf:89},
{id:9,title:"Cash position healthy despite EBITDA miss",sev:"positive",dtl:"AED 8.2B cash. 6 months coverage. No refinancing needed. Allows strategic investment.",fids:["FN-002","FN-001"],conf:93},
{id:10,title:"Third consecutive EBITDA miss -- trend requires structural response",sev:"critical",dtl:"Not one-off. Structural cost/revenue mismatch on GCC routes. Hub defense or strategic retrenchment needed.",fids:["FN-001","RM-001","FL-002"],conf:90}
],links:[{insight:"GCC yield collapse",ext:"3 LCC routes same week (IATA)",portfolio:["AD Airports -- slot reallocation","Wio Bank -- loyalty ready"],soWhat:"Cross-portfolio defense recovers AED 1.8B."},{insight:"Fuel hedge gap",ext:"Murban contango window (Bloomberg)",portfolio:["TAQA -- desk executes at group pricing"],soWhat:"Lock hedge now. AED 800M savings."}],actions:[{title:"Approve cross-portfolio hub defense",type:"Strategic",urg:"urgent",impact:"Recovers AED 1.8B. 2.4M connections preserved.",conf:88},{title:"Lock fuel hedge via TAQA desk",type:"Tactical",urg:"urgent",impact:"AED 800M savings. 38% to 65%.",conf:91},{title:"Advance A380 engine inspection to April",type:"Operational",urg:"medium",impact:"Prevents unscheduled downtime.",conf:86}]},
taqa:{feeds:[
{cat:"Generation",fid:"GN-001",name:"Taweelah A2 CCGT output",val:"1,420 MW",st:"ok",ts:"5 min ago",dtl:"94.7% capacity. Heat rate 6,180 BTU/kWh."},
{cat:"Generation",fid:"GN-002",name:"Noor Abu Dhabi Solar PV",val:"892 MW",st:"ok",ts:"3 min ago",dtl:"83% nameplate. Cloud cover -12%."},
{cat:"Generation",fid:"GN-003",name:"Al Dhafra Solar PV",val:"1,640 MW",st:"ok",ts:"2 min ago",dtl:"97% nameplate. Peak 11-14:00."},
{cat:"Generation",fid:"GN-004",name:"Jebel Ali K3 CCGT",val:"2,100 MW",st:"ok",ts:"7 min ago",dtl:"92% capacity. Dual-fuel ready."},
{cat:"Generation",fid:"GN-005",name:"Shuweihat S3 CCGT",val:"1,580 MW",st:"ok",ts:"10 min ago",dtl:"91% capacity. Desalination coupled."},
{cat:"Grid",fid:"GR-001",name:"Grid frequency",val:"50.002 Hz",st:"ok",ts:"Real-time",dtl:"Within 49.95-50.05 Hz band."},
{cat:"Grid",fid:"GR-002",name:"System demand",val:"14,200 MW",st:"ok",ts:"Real-time",dtl:"Below summer peak 18,200 MW. Reserve 22%."},
{cat:"Grid",fid:"GR-003",name:"Renewable generation share",val:"31.2%",st:"ok",ts:"Real-time",dtl:"Above 30% milestone. Barakah + Al Dhafra."},
{cat:"Grid",fid:"GR-004",name:"Spinning reserve",val:"2,800 MW",st:"ok",ts:"Real-time",dtl:"19.7% margin. Exceeds 15% requirement."},
{cat:"Grid",fid:"GR-005",name:"Transmission loss rate",val:"2.8%",st:"ok",ts:"30 min ago",dtl:"Below 3.0% target. Smart grid upgrades contributing."},
{cat:"Water",fid:"WA-001",name:"Taweelah desal output",val:"182 MIGD",st:"ok",ts:"10 min ago",dtl:"At nameplate capacity. RO efficiency 99.2%."},
{cat:"Water",fid:"WA-002",name:"Strategic water reserve",val:"3.2 days",st:"watch",ts:"1h ago",dtl:"Min threshold: 2 days. Summer draw +40% expected."},
{cat:"Water",fid:"WA-003",name:"Mirfa desal output",val:"140 MIGD",st:"ok",ts:"12 min ago",dtl:"Operating normally."},
{cat:"T&D",fid:"TD-001",name:"Transmission availability",val:"99.6%",st:"ok",ts:"30 min ago",dtl:"2 lines in maintenance. No impact."},
{cat:"T&D",fid:"TD-002",name:"Smart meter rollout",val:"78%",st:"ok",ts:"1d ago",dtl:"Target 90% by Q4. On track."},
{cat:"Financial",fid:"FN-001",name:"Jemena sale proceeds",val:"AED 8.4B",st:"ok",ts:"1d ago",dtl:"Final tranche settled. 6% above book value."},
{cat:"Financial",fid:"FN-002",name:"Monthly EBITDA",val:"AED 1.62B",st:"ok",ts:"2h ago",dtl:"+4% vs plan. Tariff structure holding."},
{cat:"Financial",fid:"FN-003",name:"Capex pipeline",val:"AED 4.2B",st:"ok",ts:"1d ago",dtl:"Solar pipeline + grid upgrades."},
{cat:"Safety",fid:"SF-001",name:"LTIR",val:"0.12",st:"ok",ts:"1d ago",dtl:"Industry best. Zero fatalities YTD."},
{cat:"ESG",fid:"ES-001",name:"Carbon intensity",val:"320 gCO2/kWh",st:"ok",ts:"1d ago",dtl:"Down 18% YoY. Barakah displacing gas."}
],insights:[
{id:1,title:"Renewable generation crosses 30% -- energy transition milestone",sev:"positive",dtl:"First sustained period above 30%. Barakah Unit 4 commercial ops + Al Dhafra at 97%. Grid stable at 99.97% reliability.",fids:["GR-003","GN-003","GR-001"],conf:97},
{id:2,title:"AED 8.4B Jemena proceeds ready for 4.5GW redeployment",sev:"positive",dtl:"Jemena settled at 6% above book. 4.5GW solar + storage pipeline identified across 3 Abu Dhabi sites. Once-in-decade window.",fids:["FN-001","FN-003"],conf:92},
{id:3,title:"Summer water reserves need pre-positioning",sev:"watch",dtl:"3.2 days vs 2-day minimum. Summer draw-down historically +40%. Taweelah at capacity. Need Mirfa contingency.",fids:["WA-002","WA-001","WA-003"],conf:85},
{id:4,title:"Grid reserve margin healthy but summer stress expected",sev:"medium",dtl:"19.7% reserve now but summer peak adds 4,000 MW demand. Spinning reserve drops to ~12% without pre-positioning.",fids:["GR-002","GR-004"],conf:83},
{id:5,title:"Carbon intensity dropping faster than plan -- Barakah effect",sev:"positive",dtl:"320 gCO2/kWh down 18% YoY. Barakah nuclear displacing gas units. Ahead of Net Zero 2050 trajectory.",fids:["ES-001","GR-003"],conf:94},
{id:6,title:"CCGT fleet operating efficiently across all plants",sev:"positive",dtl:"Taweelah 94.7%, Jebel Ali 92%, Shuweihat 91%. Heat rates within top quartile. No maintenance concerns.",fids:["GN-001","GN-004","GN-005"],conf:96},
{id:7,title:"Smart meter rollout enables demand-side management",sev:"positive",dtl:"78% rollout. Will enable dynamic pricing and load shifting. Peak shaving of 300-400 MW projected.",fids:["TD-002","GR-002"],conf:80},
{id:8,title:"Transmission losses below target -- grid modernization paying off",sev:"positive",dtl:"2.8% vs 3.0% target. Smart grid and HVDC investments contributing. AED 180M annual savings.",fids:["GR-005","TD-001"],conf:91},
{id:9,title:"Monthly EBITDA +4% vs plan -- tariff structure resilient",sev:"positive",dtl:"AED 1.62B. Regulated tariffs providing stability despite lower oil prices. Diversification working.",fids:["FN-002"],conf:93},
{id:10,title:"Solar fleet at record performance -- Al Dhafra leading",sev:"positive",dtl:"Al Dhafra 97% nameplate, Noor 83% (cloud impact). Combined 2,532 MW. Exceeding year-one projections.",fids:["GN-003","GN-002"],conf:95}
],links:[{insight:"Renewables milestone",ext:"IEA cuts demand 1.2M bbl/day",portfolio:["EWEC -- procurement shifting to renewables","KEZAD -- green industrial zone positioning"],soWhat:"Approve redeployment. AED 3.2B savings by 2030."},{insight:"Summer water reserves",ext:"NCMS 55C forecast",portfolio:["Musanada -- construction water demand","EWEC -- coordinated desal response"],soWhat:"Pre-position Mirfa contingency for summer."}],actions:[{title:"Approve AED 8.4B renewable redeployment",type:"Strategic",urg:"high",impact:"4.5GW solar + storage. AED 3.2B savings/yr by 2030.",conf:92},{title:"Pre-position summer desalination capacity",type:"Tactical",urg:"medium",impact:"Ensures water reserves through peak demand.",conf:85},{title:"Expand TAQA shore power to AD Ports",type:"Cross-Portfolio",urg:"low",impact:"Port emissions -15%. AED 40M revenue.",conf:78}]}
};
var DFLT={feeds:[{cat:"Financial",fid:"FN-001",name:"Revenue flash",val:"On plan",st:"ok",ts:"2h ago",dtl:"Within 2%."},{cat:"Operations",fid:"OP-001",name:"Output index",val:"96%",st:"ok",ts:"1h ago",dtl:"Normal."}],insights:[{id:1,title:"Operating normally",sev:"ok",dtl:"All KPIs within target.",fids:["FN-001"],conf:92}],links:[],actions:[]};

// ═══ MOVEMENTS ═══
var MOVES=[
{id:1,ent:"AD Ports",cross:false,sev:"positive",head:"Khalifa Port T4 hits 4.2M TEU -- Belt & Road rerouting now structural",body:"Fifth month above plan. Chinese cargo 18% of volume. Cranes 94.2%. Dwell time 2.8 days. Revenue AED 18.2M/day vs 16.8M plan.",
  opsSignals:[{entity:"AD Ports",signal:"T4 yard at 78%. Congestion in 6-8 weeks without expansion.",fids:["TO-001","TO-002","TO-003","FN-001"]}],
  extSignal:"UNCTAD: Belt & Road freight structurally pivoting to UAE. Jebel Ali nearing capacity.",fwd:"Phase 2 (AED 5.2B) captures AED 8B revenue by 2028, +0.4pp GDP Contribution.",act:"Strategic Decision Required -- Phase 2",actT:"decide",cxo:"Mohamed Al Jaber",cxoR:"Group CEO, AD Ports",
  contribInsights:[{entity:"AD Ports",title:"T4 outperforming 40%",conf:96}],actions:[{title:"Approve Phase 2 (AED 5.2B)",conf:94,impact:"AED 8B by 2028. +0.4pp GDP."}],baseConf:91,extSignals:["UNCTAD: Belt & Road pivot confirmed","S&P Maritime: Jebel Ali at 94% capacity","ADNOC Logistics: fuel corridor demand +18%"]},
{id:2,ent:"Silal + Al Dahra + Agthia + LuLu",cross:true,sev:"critical",head:"National food security -- two supply routes cut, 4-entity response activated",body:"Black Sea suspended Tuesday. India ban Wednesday. Silal reserves 84 days (was 96). Al Dahra deliveries -22%. Agthia flour +8%. LuLu bread pressure 4-6 weeks.",
  opsSignals:[{entity:"Silal",signal:"Wheat draw-down 2.3x normal across 4 silos. Barley declining."},{entity:"Al Dahra",signal:"Black Sea deliveries down 22%. India contracts activating."},{entity:"Agthia",signal:"Flour input costs +8%. Margins compressed."},{entity:"LuLu",signal:"Bread price +5% projected in 4-6 weeks."}],
  extSignal:"Reuters: Black Sea indefinite. India ban extended. Wheat futures +12%.",fwd:"Breach 78-day critical by April 7. Louis Dreyfus redirect + Al Dahra India = 120-day supply at AED 2.1B.",act:"Urgent Decision Required -- Food Security",actT:"urgent",cxo:"Jamal Al Dhaheri",cxoR:"CEO, Silal",cxos:[{n:"Jamal Al Dhaheri",r:"CEO, Silal"},{n:"Khedaim Al Darei",r:"MD, Al Dahra"},{n:"Alan Smith",r:"CEO, Agthia"}],
  contribInsights:[{entity:"Silal",title:"Reserves breaching 90-day threshold",conf:94}],actions:[{title:"Activate food security protocol",conf:94,impact:"120-day supply at AED 2.1B"},{title:"Expand to rice and barley",conf:85,impact:"Full commodity coverage"}],baseConf:87,extSignals:["Reuters: Black Sea corridor suspended","India MoA: wheat ban extended Q4","CBOT: wheat futures +12% in 48hrs","FAO: global food price index +4.2%"]},
{id:3,ent:"Etihad + AD Airports + Wio Bank + TAQA",cross:true,sev:"critical",head:"Hub connectivity defense -- 3 LCCs same week, 4-entity response mobilized",body:"FlyDubai AUH-RUH, Air Arabia AUH-JED and AUH-DOH same week. Load factor -5.3pp. March EBITDA -24%. Fuel 38% hedged. 4 routes below breakeven.",
  opsSignals:[{entity:"Etihad",signal:"4 routes below breakeven. Combined loss AED 8.2M/month. NPS dropped to 38.",fids:["FL-002","RM-001","NW-001","FU-001","FN-001"]},{entity:"AD Airports",signal:"Slot reallocation capacity available. Peak-hour prioritized."},{entity:"Wio Bank",signal:"Loyalty platform tested. 2.1M eligible cardholders."},{entity:"TAQA",signal:"Fuel desk: 6-month hedge at group pricing, 2.1% below market."}],
  extSignal:"IATA: 3 LCC routes same week on AUH corridors. Murban contango opens hedge window.",fwd:"Defense recovers AED 1.8B: slots (AED 400M) + loyalty (AED 200M) + fuel (AED 800M). Preserves 2.4M connections.",act:"Urgent Decision Required -- Hub Defense",actT:"urgent",cxo:"Antonoaldo Neves",cxoR:"Group CEO, Etihad",cxos:[{n:"Antonoaldo Neves",r:"Group CEO, Etihad"},{n:"Mohamed Al Jaber",r:"Group CEO, AD Ports"},{n:"Jay Jhaveri",r:"CEO, Wio Bank"}],
  contribInsights:[{entity:"Etihad",title:"GCC yield collapse",conf:94},{entity:"Etihad",title:"Fuel hedge gap AED 800M",conf:91}],actions:[{title:"Approve hub defense package",conf:88,impact:"Recovers AED 1.8B"},{title:"Lock fuel hedge via TAQA",conf:91,impact:"AED 800M savings"}],baseConf:82,extSignals:["IATA: 3 LCC routes launched same week","Bloomberg: Murban contango +$2.40","GCAA: AUH slot utilisation 72%"]},
{id:4,ent:"TAQA",cross:false,sev:"positive",head:"Renewables cross 30% -- AED 8.4B Jemena proceeds ready for 4.5GW pipeline",body:"Barakah Unit 4 + Al Dhafra 97%. Grid 99.97%. Renewable share 30.2%. Jemena AED 8.4B at 6% above book. 4.5GW pipeline across 3 sites.",
  opsSignals:[{entity:"TAQA",signal:"Grid 50.002 Hz. Renewable 30.2%. Zero curtailment. Jemena settled.",fids:["GR-003","FN-001","GR-001"]}],
  extSignal:"IEA: 2027 oil demand cut 1.2M bbl/day. BNEF: Global renewables investment $620B record.",fwd:"4.5GW: AED 3.2B annual savings by 2030. +0.3pp GDP Contribution from clean energy exports.",act:"Strategic Decision Required -- Energy Transition",actT:"decide",cxo:"Jasim Al Marzouqi",cxoR:"Group CEO, TAQA",
  contribInsights:[{entity:"TAQA",title:"Renewables cross 30%",conf:97}],actions:[{title:"Approve AED 8.4B redeployment",conf:92,impact:"4.5GW. AED 3.2B savings/yr by 2030"}],baseConf:89,extSignals:["IEA: oil demand cut 1.2M bbl/day","BNEF: global renewables $620B record","IRENA: Gulf solar LCOE below gas"]},
{id:5,ent:"Emirates Steel + Senaat + Modon",cross:true,sev:"high",head:"AI predicted furnace failure 72hrs early -- 3-entity overflow preserves AED 2.4B",body:"Thermal anomaly pattern-matched 2019 event. Predicted 48-96hr; actual 71hrs. Senaat overflow in 4hrs. Modon and Musanada orders preserved. 15% tariff reduction under review.",
  opsSignals:[{entity:"Emirates Steel",signal:"Furnace #3 down. Capacity 72%. AI predicted 72hrs ahead."},{entity:"Senaat",signal:"Overflow activated in 4hrs. 3 lines redirected."},{entity:"Modon",signal:"2 projects re-scheduled. Zero delivery delays."}],
  extSignal:"Ministry of Economy: 15% steel import tariff reduction consultation. Decision May.",fwd:"Lock Modon 2-year agreement at current pricing. Protects AED 2.4B. 3% volume discount.",act:"Decision Required -- Industrial Supply Lock",actT:"decide",cxo:"Saeed Al Remeithi",cxoR:"CEO, Emirates Steel",cxos:[{n:"Saeed Al Remeithi",r:"CEO, Emirates Steel"},{n:"Ali Al Kaabi",r:"CEO, Musanada"},{n:"Ahmed Al Khateri",r:"CEO, Modon"}],
  contribInsights:[{entity:"Emirates Steel",title:"Failure predicted 72hrs ahead",conf:89}],actions:[{title:"Lock Modon 2-year agreement",conf:85,impact:"Protects AED 2.4B"}],baseConf:78,extSignals:["Min of Economy: tariff consultation opened","Reuters: global steel prices +6%"]},
];

var WEB=[
{id:1,title:"National Food Security Network",value:"AED 5.1B",ident:"AED 5.1B",real:"AED 1.8B",pipe:"AED 3.3B",en:["Louis Dreyfus","Silal","Al Dahra","Agthia","LuLu"],desc:"4-entity supply chain activated.",st:"executing",needsAction:true,action:"Expand to rice and barley."},
{id:2,title:"Trade Corridor Integration",value:"AED 8B",ident:"AED 8B",real:"AED 2.1B",pipe:"AED 5.9B",en:["AD Ports","KEZAD","Etihad Rail"],desc:"Port + zone + rail for rerouted cargo.",st:"executing",needsAction:true,action:"Approve Phase 2."},
{id:3,title:"Etihad Hub Defense",value:"AED 1.8B",ident:"AED 1.8B",real:"AED 0",pipe:"AED 1.8B",en:["Etihad","AD Airports","Wio Bank","TAQA"],desc:"Slots + loyalty + fuel hedge.",st:"action-required",needsAction:true,action:"Approve by April 3."},
{id:4,title:"Semiconductor FDI Corridor",value:"AED 14B",ident:"AED 14B",real:"AED 0",pipe:"AED 14B",en:["KEZAD","Musanada","TAQA"],desc:"3 fabs. 8,200 jobs.",st:"action-required",needsAction:true,action:"Approve Zone 4 by April 10."},
{id:5,title:"Energy Transition Corridor",value:"AED 11.6B",ident:"AED 11.6B",real:"AED 4.2B",pipe:"AED 7.4B",en:["TAQA","ENEC","EWEC"],desc:"30% renewables. AED 8.4B redeployment.",st:"executing",needsAction:true,action:"Approve redeployment."},
{id:6,title:"Industrial Supply Shield",value:"AED 2.4B",ident:"AED 2.4B",real:"AED 0.8B",pipe:"AED 1.6B",en:["Emirates Steel","Senaat","Modon"],desc:"AI-predicted failure response.",st:"executing",needsAction:false},
{id:7,title:"Digital Economy Stack",value:"AED 3.2B",ident:"AED 3.2B",real:"AED 0.4B",pipe:"AED 2.8B",en:["Wio Bank","LuLu"],desc:"Embedded finance. BNPL.",st:"pilot",needsAction:false},
{id:8,title:"Healthcare Logistics",value:"AED 890M",ident:"AED 890M",real:"AED 620M",pipe:"AED 270M",en:["Aramex","PureHealth"],desc:"Cold-chain. 40% cost cut.",st:"executing",needsAction:false},
];
var WORLD=[
{id:1,cat:"Geopolitics",rg:"Global",title:"Black Sea Grain Corridor Suspended",src:"Reuters",ts:"6h",sev:"critical",rel:98,ent:["Silal","Al Dahra","Louis Dreyfus","Agthia","LuLu"],impact:"Food security protocol activated. 84-day reserves."},
{id:2,cat:"Trade",rg:"Asia-MENA",title:"Belt & Road Freight Pivot to UAE Structural",src:"UNCTAD",ts:"12h",sev:"positive",rel:96,ent:["AD Ports","KEZAD","Etihad Rail"],impact:"18% of AD Ports volume. Validates Phase 2."},
{id:3,cat:"Technology",rg:"Global",title:"US Semiconductor Export Controls Expanded",src:"S&P Global",ts:"1d",sev:"positive",rel:94,ent:["KEZAD","Musanada","TAQA"],impact:"3 fab tenants. AED 14B FDI."},
{id:4,cat:"Aviation",rg:"GCC",title:"3 LCC Routes Same Week on AUH Corridors",src:"IATA",ts:"2d",sev:"high",rel:92,ent:["Etihad","AD Airports"],impact:"Yield compression 8-12%. Hub defense activated."},
{id:5,cat:"Energy",rg:"Global",title:"IEA Cuts 2027 Oil Demand 1.2M bbl/day",src:"IEA",ts:"3d",sev:"medium",rel:88,ent:["TAQA","ENEC","EWEC"],impact:"Validates renewable redeployment."},
{id:6,cat:"Regulation",rg:"UAE",title:"Steel Tariff Reduction 15% Under Review",src:"Min of Economy",ts:"4d",sev:"high",rel:90,ent:["Emirates Steel","Senaat","Modon"],impact:"Lock supply agreements."},
{id:7,cat:"Regulation",rg:"UAE",title:"Basel IV Accelerated to Q3 2026",src:"Central Bank",ts:"3d",sev:"medium",rel:85,ent:["Wio Bank","LuLu"],impact:"Capital buffer AED 400M."},
{id:8,cat:"Climate",rg:"MENA",title:"Record 55C Summer Forecast",src:"NCMS",ts:"5d",sev:"medium",rel:82,ent:["TAQA","EWEC","Musanada"],impact:"Peak power +18%."},
{id:9,cat:"Finance",rg:"Global",title:"Fed Rate Hold Through 2026",src:"Fed",ts:"1w",sev:"positive",rel:78,ent:["Modon","AD Ports"],impact:"Favorable financing."},
{id:10,cat:"Healthcare",rg:"Global",title:"WHO Pathogen Surveillance Escalated",src:"WHO",ts:"6d",sev:"low",rel:65,ent:["PureHealth"],impact:"Monitoring."},
];
var SCEN=[
{id:1,nm:"Oil Below $50",pr:"15%",im:"Severe",fin:{r:-42e9,p:-18e9,g:-1.8}},{id:2,nm:"GCC Escalation",pr:"8%",im:"Critical",fin:{r:-68e9,p:-32e9,g:-3.2}},{id:3,nm:"AI Disruption",pr:"40%",im:"Transformative",fin:{r:12e9,p:8e9,g:0.6}},{id:4,nm:"Food Crisis",pr:"25%",im:"Severe",fin:{r:-28e9,p:-12e9,g:-1.2}},{id:5,nm:"China Trade Pivot",pr:"35%",im:"Favorable",fin:{r:35e9,p:15e9,g:1.4}},{id:6,nm:"Pandemic Return",pr:"12%",im:"Severe",fin:{r:-35e9,p:-15e9,g:-1.5}},{id:7,nm:"Rate Shock",pr:"18%",im:"Moderate",fin:{r:-15e9,p:-8e9,g:-0.6}},{id:8,nm:"Green Supercycle",pr:"30%",im:"Favorable",fin:{r:25e9,p:12e9,g:1.1}},{id:9,nm:"Hormuz Block",pr:"5%",im:"Critical",fin:{r:-85e9,p:-40e9,g:-4.1}},{id:10,nm:"India FTA",pr:"45%",im:"Favorable",fin:{r:18e9,p:9e9,g:0.8}},{id:11,nm:"Climate 55C",pr:"20%",im:"Severe",fin:{r:-20e9,p:-10e9,g:-0.9}},{id:12,nm:"Sovereign Upgrade",pr:"35%",im:"Favorable",fin:{r:15e9,p:8e9,g:0.7}},
];

// ═══ FUTURISTIC UI PRIMITIVES ═══
function GlassCard({children,sx,onClick,glow,pulse,className}){
  var cls = (glow ? "glass-glow " : "") + (pulse ? "critical-pulse " : "") + (className || "");
  return <div onClick={onClick} className={cls} style={{
    background: C.bgC + "CC",
    backdropFilter: "blur(24px) saturate(1.2)",
    WebkitBackdropFilter: "blur(24px) saturate(1.2)",
    borderRadius: 20,
    border: "1px solid " + (glow ? C.biG + "35" : C.brd + "80"),
    boxShadow: glow
      ? "0 0 40px " + C.glow + ", 0 8px 32px " + C.sL + ", inset 0 1px 0 " + C.biG + "10"
      : "0 4px 24px " + C.sL + ", inset 0 1px 0 rgba(255,255,255,0.04)",
    padding: 24,
    transition: "all 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
    ...(sx || {}),
    ...(onClick ? {cursor:"pointer"} : {})
  }}>{children}</div>
}
function Bg({children,color}){var c=color||C.acc;return <span style={{display:"inline-flex",alignItems:"center",fontSize:10,fontWeight:700,padding:"4px 12px",borderRadius:100,color:c,background:c+"12",border:"1px solid "+c+"20",textTransform:"uppercase",letterSpacing:1,backdropFilter:"blur(8px)"}}>{children}</span>}
function SevB({s}){var m={critical:[C.dec,"CRITICAL"],urgent:[C.dec,"URGENT"],high:[C.err,"HIGH"],medium:[C.warn,"MEDIUM"],positive:[C.ok,"POSITIVE"],watch:[C.warn,"WATCH"],ok:[C.ok,"NORMAL"]};var v=m[s]||[C.info,"INFO"];return <Bg color={v[0]}>{v[1]}</Bg>}
function PBar({v,mx,color,h}){return <div style={{background:C.accOff+"30",borderRadius:h||6,height:h||6,width:"100%",overflow:"hidden"}}><div style={{width:Math.min(v/(mx||100)*100,100)+"%",height:"100%",background:"linear-gradient(90deg,"+( color||C.acc)+"80,"+(color||C.acc)+")",borderRadius:h||6,boxShadow:"0 0 12px "+(color||C.acc)+"40"}}/></div>}
function Met({label,value,sub,trend,color,live}){
  return <div style={{padding:"18px 20px",background:C.bgP+"80",borderRadius:16,border:"1px solid "+C.brdLt+"80",minWidth:140,position:"relative",overflow:"hidden",backdropFilter:"blur(12px)"}}>
    {live && <div style={{position:"absolute",top:8,right:8}}><LiveDot/></div>}
    <div style={{fontSize:10,color:C.sub,marginBottom:8,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5}}>{label}</div>
    <div style={{fontSize:28,fontWeight:700,color:color||C.h1,...DM,letterSpacing:"-0.02em"}}>{value}</div>
    {sub&&<div style={{fontSize:12,color:trend==="up"?C.ok:trend==="down"?C.err:C.sub,marginTop:6,display:"flex",alignItems:"center",gap:4,fontWeight:600}}>{trend==="up"&&<ArrowUpRight size={12}/>}{trend==="down"&&<ArrowDownRight size={12}/>}{sub}</div>}
  </div>
}
function Hd({children,sub,count}){return <div style={{marginBottom:22,display:"flex",alignItems:"flex-end",justifyContent:"space-between"}}><div><h2 style={{fontSize:24,fontWeight:700,color:C.h1,margin:0,...DM,letterSpacing:"-0.01em"}}>{children}</h2>{sub&&<p style={{fontSize:13,color:C.sub,margin:"6px 0 0",letterSpacing:"0.02em"}}>{sub}</p>}</div>{count!==undefined&&<div style={{fontSize:12,fontWeight:700,color:C.acc,fontFamily:"Tahoma,Geneva,sans-serif",padding:"4px 12px",background:C.acc+"08",borderRadius:8,border:"1px solid "+C.acc+"15"}}>{count}</div>}</div>}
function LiveDot({color,size}){var c=color||C.biG;var s=size||7;return <span style={{width:s,height:s,borderRadius:"50%",background:c,display:"inline-block",animation:"livePulse 2s ease-in-out infinite",boxShadow:"0 0 8px "+c+"80, 0 0 20px "+c+"30"}}/>}
function LiveNum({base,variance,prefix,suffix,color,decimals,integer}){var t=useState(base);useEffect(function(){var iv=setInterval(function(){t[1](function(p){var d=(Math.random()-0.48)*(variance||1);var nv=p+d;return integer?Math.round(nv):decimals!==undefined?Math.round(nv*Math.pow(10,decimals))/Math.pow(10,decimals):Math.round(nv*10)/10})},3000+Math.random()*2000);return function(){clearInterval(iv)}},[]);var display=integer?Math.round(t[0]).toLocaleString():decimals!==undefined?t[0].toFixed(decimals):t[0].toLocaleString();return <span style={{color:color||C.h1,fontVariantNumeric:"tabular-nums",fontFamily:"Tahoma,Geneva,sans-serif",transition:"all 0.6s cubic-bezier(0.4,0,0.2,1)"}}>{prefix||""}{display}{suffix||""}</span>}
function ConfBar({value,color}){var w=Math.min(value,100);return <div style={{display:"flex",alignItems:"center",gap:10}}><div style={{flex:1,height:4,background:C.accOff+"30",borderRadius:2,overflow:"hidden"}}><div className="conf-bar" style={{height:"100%",background:"linear-gradient(90deg,"+(color||C.biG)+"80,"+(color||C.biG)+")",borderRadius:2,width:w+"%",boxShadow:"0 0 12px "+(color||C.biG)+"40"}}/></div><span style={{fontSize:12,fontWeight:700,color:color||C.biG,fontFamily:"Tahoma,Geneva,sans-serif",minWidth:36,textAlign:"right"}}>{Math.round(value)}%</span></div>}
function MarketTicker({label,base,prevClose,variance}){var t=useState(base);useEffect(function(){var iv=setInterval(function(){t[1](function(p){return Math.round((p+(Math.random()-0.48)*(variance||0.1))*100)/100})},2500+Math.random()*2000);return function(){clearInterval(iv)}},[]);var pct=((t[0]-prevClose)/prevClose*100);var isUp=pct>=0;return <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",background:C.bgP+"60",borderRadius:8,border:"1px solid "+C.brdLt+"60"}}><span style={{color:C.sub,fontSize:11,fontWeight:600,letterSpacing:0.5}}>{label}</span><strong style={{color:C.ink,fontVariantNumeric:"tabular-nums",fontSize:13,fontFamily:"Tahoma,Geneva,sans-serif"}}>{label==="Murban"?"$":""}{t[0].toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}</strong><span style={{fontSize:10,fontWeight:700,color:isUp?C.ok:C.err,padding:"2px 6px",borderRadius:4,background:isUp?C.ok+"10":C.err+"10"}}>{isUp?"+":""}{pct.toFixed(2)}%</span></div>}
function CXO({name,role}){return <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",background:C.bgP+"60",borderRadius:14,border:"1px solid "+C.brdLt+"60",backdropFilter:"blur(8px)"}}><div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,"+C.acc+"90,"+C.accDk+")",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px "+C.acc+"30"}}><Users size={14} color={C.inv}/></div><div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:C.h1}}>{name}</div><div style={{fontSize:11,color:C.sub,letterSpacing:0.3}}>{role}</div></div><button style={{width:30,height:30,borderRadius:"50%",border:"1px solid "+C.brd+"60",background:C.bgC+"80",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}}><Phone size={11} color={C.acc}/></button><button style={{width:30,height:30,borderRadius:"50%",border:"1px solid "+C.brd+"60",background:C.bgC+"80",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}}><Mail size={11} color={C.acc}/></button></div>}
function CXOs({m}){if(m.cxos)return <div style={{display:"flex",flexDirection:"column",gap:6}}>{m.cxos.map(function(cx,i){return <CXO key={i} name={cx.n} role={cx.r}/>})}</div>;return <CXO name={m.cxo} role={m.cxoR}/>}
function TTip({active,payload,label}){if(!active||!payload||!payload.length)return null;return <div style={{background:C.bgC+"EE",backdropFilter:"blur(20px)",border:"1px solid "+C.brd,borderRadius:12,padding:"10px 14px",boxShadow:"0 8px 32px "+C.sH}}><div style={{fontSize:11,fontWeight:600,color:C.sub,marginBottom:4}}>{label}</div>{payload.map(function(p,i){return <div key={i} style={{fontSize:13,color:p.color||C.ink,fontWeight:600}}>{p.name}: {typeof p.value==="number"?p.value.toLocaleString():p.value}</div>})}</div>}

// ═══ LIVE DATA STRIP — horizontal scrolling ticker with live numbers ═══
function TickerVal({base,variance,decimals,color}){
  var t=useState(base);
  useEffect(function(){var iv=setInterval(function(){t[1](function(p){var d=(Math.random()-0.48)*(variance||0.1);return decimals!==undefined?Math.round((p+d)*Math.pow(10,decimals))/Math.pow(10,decimals):Math.round(p+d)})},1800+Math.random()*1200);return function(){clearInterval(iv)}},[]);
  var display=decimals!==undefined?t[0].toFixed(decimals):Math.round(t[0]).toLocaleString();
  var prev=useRef(base);var dir=t[0]>=prev.current?"up":"down";prev.current=t[0];
  return <span style={{color:color||C.h1,fontVariantNumeric:"tabular-nums",transition:"color 0.4s"}}>{display}</span>
}
function TickerDelta({base,variance}){
  var pct=useState(((Math.random()-0.5)*2).toFixed(2));
  useEffect(function(){var iv=setInterval(function(){pct[1](function(p){var v=parseFloat(p)+(Math.random()-0.48)*0.08;return v.toFixed(2)})},2200+Math.random()*1500);return function(){clearInterval(iv)}},[]);
  var val=parseFloat(pct[0]);var isUp=val>=0;
  return <span style={{fontSize:10,fontWeight:700,color:isUp?C.ok:C.err,padding:"1px 5px",borderRadius:4,background:isUp?C.ok+"10":C.err+"10"}}>{isUp?"+":""}{pct[0]}%</span>
}
function DataStrip(){
  var tickers=[
    {n:"ADX",val:10248,v:6,d:0,pre:""},
    {n:"TAQA",val:18.42,v:0.04,d:2,pre:""},
    {n:"AD Ports",val:5.86,v:0.02,d:2,pre:""},
    {n:"PureHealth",val:3.74,v:0.015,d:2,pre:""},
    {n:"Agthia",val:6.92,v:0.03,d:2,pre:""},
    {n:"LuLu",val:2.58,v:0.01,d:2,pre:""},
    {n:"Emirates Steel",val:1.84,v:0.008,d:2,pre:""},
    {n:"Murban",val:77.85,v:0.12,d:2,pre:"$"},
  ];
  var prevMap=useRef({});
  return <div style={{overflow:"hidden",position:"relative",height:32,marginBottom:0}}>
    <div style={{display:"flex",gap:40,animation:"tickerScroll 50s linear infinite",width:"200%",paddingTop:6}}>
      {[0,1].map(function(pass){return <Fragment key={pass}>{tickers.map(function(tk,i){
        return <div key={pass+"-"+i} style={{display:"flex",alignItems:"center",gap:7,flexShrink:0}}>
          <span style={{fontSize:11,fontWeight:600,color:C.sub}}>{tk.n}</span>
          <span style={{fontSize:11,fontWeight:700,color:C.acc}}>{tk.pre}<TickerVal base={tk.val} variance={tk.v} decimals={tk.d===0?undefined:tk.d} color={C.acc}/></span>
          <TickerDelta base={tk.val} variance={tk.v}/>
        </div>
      })}</Fragment>})}
    </div>
  </div>
}

// ═══ AUTO-SCROLLING MOVEMENT CAROUSEL ═══
function LiveConfidence({base}){
  var v=useState(base);
  useEffect(function(){var iv=setInterval(function(){v[1](function(p){var d=(Math.random()-0.3)*0.4;return Math.min(Math.max(p+d,base-2),99)})},2800+Math.random()*2000);return function(){clearInterval(iv)}},[base]);
  var col=v[0]>=90?C.ok:v[0]>=80?C.biG:C.warn;
  return <div style={{textAlign:"center",padding:"8px 14px",background:col+"08",borderRadius:12,border:"1px solid "+col+"15",minWidth:90}}>
    <div style={{fontSize:9,color:C.sub,letterSpacing:1,marginBottom:3,display:"flex",alignItems:"center",gap:4,justifyContent:"center"}}><span style={{width:5,height:5,borderRadius:"50%",background:col,animation:"livePulse 1.5s infinite",boxShadow:"0 0 6px "+col+"80"}}/>AI CONF.</div>
    <div style={{fontSize:26,fontWeight:700,color:col,...DM,lineHeight:1,transition:"color 0.6s"}}>{Math.round(v[0])}%</div>
  </div>
}
function LiveFeedCount({base}){
  var v=useState(base);
  useEffect(function(){var iv=setInterval(function(){v[1](function(p){return p+Math.floor(Math.random()*3)+1})},2200+Math.random()*1500);return function(){clearInterval(iv)}},[]);
  return <span style={{fontWeight:700,color:C.acc,transition:"all 0.4s"}}>{v[0].toLocaleString()}</span>
}
function AvgLiveConfidence({moves}){
  var baseAvg=moves.reduce(function(a,m){return a+m.baseConf},0)/moves.length;
  var v=useState(baseAvg);
  useEffect(function(){var iv=setInterval(function(){v[1](function(p){var d=(Math.random()-0.3)*0.35;return Math.min(Math.max(p+d,baseAvg-1),99)})},2500+Math.random()*1500);return function(){clearInterval(iv)}},[baseAvg]);
  var col=v[0]>=90?C.ok:v[0]>=80?C.biG:C.warn;
  return <div>
    <div style={{fontSize:26,fontWeight:700,color:col,...DM,transition:"color 0.6s"}}>
      {v[0].toFixed(1)}<span style={{fontSize:16}}>%</span>
    </div>
    <div style={{display:"flex",alignItems:"center",gap:4,marginTop:3}}>
      <span style={{width:5,height:5,borderRadius:"50%",background:col,animation:"livePulse 1.5s infinite",boxShadow:"0 0 6px "+col+"80"}}/>
      <span style={{fontSize:11,color:C.sub}}>Avg across {moves.length} decisions</span>
    </div>
  </div>
}
function LiveOpsVal({val}){
  var num=parseFloat(val);var isNum=!isNaN(num)&&val.match(/[\d.]+/);
  var v=useState(num||0);
  useEffect(function(){if(!isNum)return;var iv=setInterval(function(){v[1](function(p){return Math.round((p+(Math.random()-0.48)*0.3)*100)/100})},3500+Math.random()*2000);return function(){clearInterval(iv)}},[]);
  if(!isNum)return <span>{val}</span>;
  var prefix=val.replace(/[\d.,+%-]+/g,"").trim();
  return <span>{val.startsWith("+")||val.startsWith("-")?val.charAt(0):""}{prefix?prefix+" ":""}{v[0].toFixed(val.includes(".")?1:0)}{val.includes("%")?"%":val.includes("hrs")?"hrs":val.includes("min")?"min":""}</span>
}
function MovementCarousel({moves,getConf,getExtCount,onSelect}){
  var scrollRef=useRef(null);
  var autoRef=useRef(null);
  var pausedRef=useRef(false);
  var activeS=useState(0);
  var tickS=useState(0);
  useEffect(function(){var t=setInterval(function(){tickS[1](function(p){return p+1})},3000);return function(){clearInterval(t)}},[]);
  useEffect(function(){
    autoRef.current=setInterval(function(){
      if(pausedRef.current)return;
      activeS[1](function(p){
        var next=(p+1)%moves.length;
        if(scrollRef.current){
          var card=scrollRef.current.children[next];
          if(card){scrollRef.current.scrollTo({left:card.offsetLeft-scrollRef.current.offsetLeft-16,behavior:"smooth"})}
        }
        return next;
      });
    },5000);
    return function(){clearInterval(autoRef.current)}
  },[moves.length]);

  function goTo(idx){
    activeS[1](idx);
    if(scrollRef.current){
      var card=scrollRef.current.children[idx];
      if(card){scrollRef.current.scrollTo({left:card.offsetLeft-scrollRef.current.offsetLeft-16,behavior:"smooth"})}
    }
  }
  var visibleExt=Math.min(1+Math.floor(tickS[0]/2),4);

  return <div
    onMouseEnter={function(){pausedRef.current=true}}
    onMouseLeave={function(){pausedRef.current=false}}
  >
    {/* Dot indicators */}
    <div style={{display:"flex",gap:6,marginBottom:14,justifyContent:"center"}}>
      {moves.map(function(m,i){
        var col=m.sev==="positive"?C.ok:m.sev==="critical"?C.dec:C.warn;
        return <button key={i} onClick={function(){goTo(i)}} style={{
          width:activeS[0]===i?28:8,height:8,borderRadius:4,border:"none",cursor:"pointer",
          background:activeS[0]===i?col:C.accOff+"60",
          transition:"all 0.4s cubic-bezier(0.4,0,0.2,1)",
          boxShadow:activeS[0]===i?"0 0 8px "+col+"50":"none"
        }}/>
      })}
    </div>
    {/* Scrollable cards */}
    <div ref={scrollRef} style={{
      display:"flex",gap:18,overflowX:"auto",scrollSnapType:"x mandatory",
      paddingBottom:12,paddingTop:8,scrollbarWidth:"none",msOverflowStyle:"none",
      WebkitOverflowScrolling:"touch"
    }}>
      {moves.map(function(m,idx){
        var col=m.sev==="positive"?C.ok:m.sev==="critical"?C.dec:C.warn;
        var actCol=m.actT==="urgent"?C.dec:C.acc;
        var isActive=activeS[0]===idx;
        var extVisible=m.extSignals?Math.min(visibleExt,m.extSignals.length):1;
        var feedBase=m.opsSignals.length*180+idx*120+400;
        return <div key={m.id} onClick={function(){onSelect(m)}} style={{
          minWidth:isActive?460:420,maxWidth:isActive?500:460,flex:"0 0 auto",scrollSnapAlign:"center",
          background:C.bgC+"CC",backdropFilter:"blur(24px) saturate(1.2)",
          borderRadius:20,border:"1px solid "+(isActive?col+"50":C.brd+"50"),
          boxShadow:isActive?"0 12px 48px "+col+"18, 0 0 0 1px "+col+"15, 0 2px 8px rgba(0,0,0,0.06)":"0 4px 20px "+C.sL,
          padding:0,cursor:"pointer",overflow:"hidden",position:"relative",
          transition:"all 0.5s cubic-bezier(0.4,0,0.2,1)",
          transform:isActive?"scale(1.02)":"scale(0.96)",
          opacity:isActive?1:0.8
        }}>
          {/* ── Severity color stripe at top ── */}
          <div style={{height:3,background:col,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.4) 50%,transparent 100%)",animation:"shimmer 2.5s linear infinite",backgroundSize:"200% 100%"}}/>
          </div>

          <div style={{padding:"22px 26px"}}>
            {/* ── ROW 1: Entity + Severity | Confidence ── */}
            <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:16,alignItems:"center",marginBottom:14}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <span style={{fontSize:16,fontWeight:700}}>{m.ent}</span>
                  {m.cross&&<Bg color={C.biG}>CROSS</Bg>}
                </div>
                <SevB s={m.sev}/>
              </div>
              <LiveConfidence base={m.baseConf}/>
            </div>

            {/* ── ROW 2: Headline ── */}
            <div style={{fontSize:14,fontWeight:600,marginBottom:14,lineHeight:1.5,...DM,color:C.h1}}>{m.head}</div>

            {/* ── ROW 3: Live feeds counter ── */}
            <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",background:C.acc+"06",borderRadius:8,marginBottom:14,border:"1px solid "+C.acc+"10"}}>
              <Activity size={12} color={C.acc}/>
              <span style={{fontSize:11,color:C.sub}}>Feeds analyzed:</span>
              <LiveFeedCount base={feedBase}/>
              <span style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:4}}><span style={{width:4,height:4,borderRadius:"50%",background:C.ok,animation:"livePulse 1s infinite"}}/><span style={{fontSize:10,color:C.ok,fontWeight:600}}>Processing</span></span>
            </div>

            {/* ── ROW 4: Internal signals ── */}
            <div style={{marginBottom:14}}>
              <div style={{fontSize:10,fontWeight:700,color:C.cE,letterSpacing:1,marginBottom:8,display:"flex",alignItems:"center",gap:5}}>
                <Database size={11} color={C.cE}/>INTERNAL SIGNALS
                <span style={{marginLeft:"auto",fontSize:10,color:C.sub}}>{m.opsSignals.length} sources</span>
              </div>
              {m.opsSignals.slice(0,2).map(function(os,oi){return <div key={oi} className="feed-new" style={{padding:"8px 10px",background:C.cE+"06",borderRadius:8,borderLeft:"3px solid "+C.cE,marginBottom:5}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                  <span style={{fontSize:11,fontWeight:700,color:C.cE}}>{os.entity}</span>
                  <span style={{fontSize:9,color:C.cE,display:"flex",alignItems:"center",gap:3,fontWeight:600}}><span style={{width:4,height:4,borderRadius:"50%",background:C.cE,animation:"livePulse 2s infinite"}}/>live</span>
                </div>
                <div style={{fontSize:12,lineHeight:1.4,color:C.sub}}>{os.signal.length>80?os.signal.substring(0,80)+"...":os.signal}</div>
              </div>})}
            </div>

            {/* ── ROW 5: External signals — same card format as internal ── */}
            <div style={{marginBottom:14}}>
              <div style={{fontSize:10,fontWeight:700,color:C.cF,letterSpacing:1,marginBottom:8,display:"flex",alignItems:"center",gap:5}}>
                <Globe2 size={11} color={C.cF}/>EXTERNAL SIGNALS
                <span style={{marginLeft:"auto",fontSize:10,color:C.sub}}>{extVisible} live</span>
              </div>
              {m.extSignals&&m.extSignals.slice(0,extVisible).map(function(sig,si){
                var src=sig.split(":")[0]||"Source";
                var txt=sig.substring(sig.indexOf(":")+1).trim()||sig;
                return <div key={si} className="feed-new" style={{padding:"8px 10px",background:C.cF+"06",borderRadius:8,borderLeft:"3px solid "+C.cF,marginBottom:5}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                  <span style={{fontSize:11,fontWeight:700,color:C.cF}}>{src}</span>
                  <span style={{fontSize:9,color:C.cF,display:"flex",alignItems:"center",gap:3,fontWeight:600}}><span style={{width:4,height:4,borderRadius:"50%",background:C.cF,animation:si===extVisible-1?"livePulse 1.5s infinite":"none"}}/>live</span>
                </div>
                <div style={{fontSize:12,lineHeight:1.4,color:C.sub}}>{txt.length>70?txt.substring(0,70)+"...":txt}</div>
              </div>})}
            </div>

            {/* ── ROW 6: Forward outlook ── */}
            <div style={{padding:"10px 12px",background:C.biG+"06",borderRadius:10,border:"1px solid "+C.biG+"10",marginBottom:14}}>
              <div style={{fontSize:10,fontWeight:700,color:C.biG,letterSpacing:0.5,marginBottom:3}}>FORWARD</div>
              <div style={{fontSize:12,lineHeight:1.5,color:C.ink}}>{m.fwd.length>110?m.fwd.substring(0,110)+"...":m.fwd}</div>
            </div>

            {/* ── ROW 7: Action bar ── */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px",background:actCol+"06",borderRadius:10,border:"1px solid "+actCol+"15"}}>
              <div style={{display:"flex",alignItems:"center",gap:5}}>
                {m.actT==="urgent"?<AlertTriangle size={13} color={actCol}/>:<Target size={13} color={actCol}/>}
                <span style={{fontSize:12,fontWeight:600,color:actCol}}>{m.actT==="urgent"?"URGENT":"STRATEGIC"}</span>
              </div>
              <button onClick={function(e){e.stopPropagation();onSelect(m)}} style={{padding:"7px 18px",borderRadius:8,border:"none",background:"linear-gradient(135deg,"+actCol+","+actCol+"DD)",color:C.inv,fontSize:11,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 10px "+actCol+"30"}}>Deep Dive</button>
            </div>
          </div>
        </div>
      })}
    </div>
  </div>
}

// ═══ DAILY BRIEF ═══
function PgBrief(){
  var selMv=useState(null);var mv=selMv[0];
  var liveTick=useState(0);var extIdx=useState(0);
  useEffect(function(){var t=setInterval(function(){liveTick[1](function(p){return p+1})},4000);return function(){clearInterval(t)}},[]);
  useEffect(function(){var t=setInterval(function(){extIdx[1](function(p){return p+1})},6000);return function(){clearInterval(t)}},[]);
  function getConf(m){var boost=Math.min(liveTick[0]*0.3,8);return Math.min(m.baseConf+boost,99)}
  function getExtCount(m){if(!m.extSignals)return 1;return Math.min(1+Math.floor(liveTick[0]/2),m.extSignals.length)}
  if(!mv) return (<div>
    {/* Hero */}
    <div style={{borderRadius:24,padding:"36px 40px",marginBottom:32,position:"relative",overflow:"hidden",background:"linear-gradient(135deg,"+C.acc+","+C.accDk+","+C.h1+")",color:C.inv}}>
      <div style={{position:"absolute",inset:0,background:"url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}/>
      <div style={{position:"absolute",right:-80,top:-80,width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(255,255,255,0.06),transparent 70%)",animation:"floatSlow 8s ease-in-out infinite"}}/>
      <div style={{position:"absolute",left:0,top:0,width:"100%",height:"100%",background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.02),transparent)",animation:"shimmer 6s linear infinite",backgroundSize:"200% 100%"}}/>
      <div style={{position:"relative",zIndex:1,display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><LiveDot/><span style={{fontSize:12,fontWeight:600,opacity:0.7,letterSpacing:1.5,textTransform:"uppercase"}}>Live -- Monday, 31 March 2026</span></div>
          <h1 style={{fontSize:34,fontWeight:700,margin:"0 0 16px",...DM,letterSpacing:"-0.02em",lineHeight:1.2}}>Good morning, Your Excellency</h1>
          <p style={{fontSize:15,lineHeight:1.9,margin:0,opacity:0.88,maxWidth:720}}>Grain reserves at <strong style={{color:"#FF9B8B"}}>84 days</strong>. 3 LCCs launched same week on AUH. <strong style={{color:"#8BDB9B"}}>AD Ports capturing structural trade shift. KEZAD: AED 14B semiconductor FDI.</strong></p>
        </div>
        <div style={{padding:"20px 26px",background:"rgba(255,255,255,0.06)",borderRadius:20,border:"1px solid rgba(255,255,255,0.1)",backdropFilter:"blur(20px)",textAlign:"center"}}>
          <div style={{fontSize:10,opacity:0.6,letterSpacing:2,fontWeight:700,marginBottom:4}}>PORTFOLIO HEALTH</div>
          <div style={{fontSize:56,fontWeight:700,...DM,lineHeight:1,letterSpacing:"-0.03em"}}>4.1</div>
          <div style={{fontSize:11,opacity:0.5,marginTop:2}}>/5.0</div>
        </div>
      </div>
    </div>

    {/* KPI Strip */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:32}}>
      {[
        {k:"Revenue",a:"AED 492.18B",d:"+2.9%",up:true,base:492.18,v:0.02},
        {k:"GDP Contribution",a:"AED 318.42B",d:"-2.1%",up:false,base:318.42,v:0.01},
        {k:"EBITDA",a:"AED 82.36B",d:"+3.8%",up:true,base:82.36,v:0.008},
        {k:"Net Profit",a:"AED 48.71B",d:"+6.7%",up:true,base:48.71,v:0.005},
        {k:"Jobs Created",a:"83,648",d:"+8%",up:true},
        {k:"Emiratization",a:"44%",d:"+1pp",up:true}
      ].map(function(k){return <GlassCard key={k.k} sx={{padding:"16px 18px",textAlign:"center"}}>
        <div style={{fontSize:10,color:C.sub,fontWeight:700,marginBottom:8,textTransform:"uppercase",letterSpacing:1.5}}>{k.k}</div>
        <div style={{fontSize:20,fontWeight:700,...DM,marginBottom:8,letterSpacing:"-0.02em"}}>
          {k.base ? <span>AED <LiveNum base={k.base} variance={k.v} decimals={2}/><span style={{fontSize:12,fontWeight:600,color:C.sub}}>B</span></span> : k.a}
        </div>
        <span style={{fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20,background:k.up?C.ok+"10":C.err+"10",color:k.up?C.ok:C.err,border:"1px solid "+(k.up?C.ok:C.err)+"20"}}>{k.d}</span>
      </GlassCard>})}
    </div>

    {/* AUTO-SCROLLING MOVEMENT CAROUSEL */}
    <Hd sub={MOVES.length+" movements since last session"} count={MOVES.length}>What Changed</Hd>
    <MovementCarousel moves={MOVES} getConf={getConf} getExtCount={getExtCount} onSelect={function(m){selMv[1](m)}}/>

    {/* ── VALUE SNAPSHOT — full-width strip ── */}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:12,marginTop:28,marginBottom:28}}>
      <GlassCard sx={{padding:"16px 18px",background:C.err+"06",border:"1px solid "+C.err+"15"}}>
        <div style={{fontSize:10,fontWeight:700,color:C.err,letterSpacing:1,marginBottom:4}}>VALUE AT RISK</div>
        <div style={{fontSize:26,fontWeight:700,color:C.err,...DM}}>AED <LiveNum base={4.8} variance={0.01} decimals={1} color={C.err}/>B</div>
        <div style={{fontSize:11,color:C.sub,marginTop:3}}>Food + Hub + Steel</div>
      </GlassCard>
      <GlassCard sx={{padding:"16px 18px",background:C.ok+"06",border:"1px solid "+C.ok+"15"}}>
        <div style={{fontSize:10,fontWeight:700,color:C.ok,letterSpacing:1,marginBottom:4}}>OPPORTUNITY</div>
        <div style={{fontSize:26,fontWeight:700,color:C.ok,...DM}}>AED <LiveNum base={25.2} variance={0.02} decimals={1} color={C.ok}/>B</div>
        <div style={{fontSize:11,color:C.sub,marginTop:3}}>Trade + Semicon + Energy</div>
      </GlassCard>
      <GlassCard sx={{padding:"16px 18px",background:C.biG+"06",border:"1px solid "+C.biG+"15"}}>
        <div style={{fontSize:10,fontWeight:700,color:C.biG,letterSpacing:1,marginBottom:4}}>AI CONFIDENCE</div>
        <AvgLiveConfidence moves={MOVES}/>
      </GlassCard>
      <GlassCard sx={{padding:"16px 18px",background:C.info+"06",border:"1px solid "+C.info+"15"}}>
        <div style={{fontSize:10,fontWeight:700,color:C.info,letterSpacing:1,marginBottom:4}}>LIVE FEEDS</div>
        <div style={{fontSize:26,fontWeight:700,color:C.info,...DM}}><LiveNum base={10247} variance={3} integer color={C.info}/></div>
        <div style={{display:"flex",alignItems:"center",gap:4,marginTop:3}}>
          <span style={{width:5,height:5,borderRadius:"50%",background:C.info,animation:"livePulse 1.5s infinite",boxShadow:"0 0 6px "+C.info+"80"}}/>
          <span style={{fontSize:11,color:C.sub}}>Across 18 entities</span>
        </div>
      </GlassCard>
    </div>

    {/* ── TWO-COLUMN: Nexus + This Week ── */}
    <div style={{display:"grid",gridTemplateColumns:"1.2fr 0.8fr",gap:24,marginBottom:28}}>
      {/* NEXUS DETECTED */}
      <div>
        <Hd>Nexus Detected</Hd>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>{[
          {icon:Link2,sig:"TAQA fuel desk can lock Etihad hedge at group pricing -- saving AED 800M vs market",c:C.biG},
          {icon:GitBranch,sig:"AD Ports congestion + KEZAD overflow = integrated logistics solution without capex",c:C.cE},
          {icon:Shield,sig:"Emirates Steel AI prediction saved 3 Musanada government projects worth AED 2.4B",c:C.ok},
          {icon:Zap,sig:"Silal + Al Dahra + Agthia + LuLu: 4 entities activated in 48hrs",c:C.err},
        ].map(function(s,i){var Ic=s.icon;return <div key={i} style={{padding:"14px 16px",background:s.c+"06",borderRadius:14,border:"1px solid "+s.c+"12",display:"flex",gap:12,alignItems:"flex-start",backdropFilter:"blur(8px)"}}>
          <div style={{width:32,height:32,borderRadius:10,background:s.c+"12",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic size={15} color={s.c}/></div>
          <div style={{fontSize:13,lineHeight:1.6,color:C.ink}}>{s.sig}</div>
        </div>})}</div>
      </div>

      {/* THIS WEEK */}
      <div>
        <Hd>This Week</Hd>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>{[{d:"Today",t:"Food security protocol",u:true},{d:"Wed",t:"Hub defense deadline",u:true},{d:"Thu",t:"KEZAD Zone 4 board",u:false},{d:"Fri",t:"TAQA redeployment",u:false},{d:"Sun",t:"Steel tariff brief",u:false}].map(function(ev,i){return <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:ev.u?C.dec+"06":C.bgP+"60",borderRadius:12,border:"1px solid "+(ev.u?C.dec+"18":C.brdLt+"40")}}>
          <div style={{fontSize:12,fontWeight:700,color:ev.u?C.dec:C.acc,width:40}}>{ev.d}</div>
          <div style={{fontSize:13,flex:1,fontWeight:500}}>{ev.t}</div>
          {ev.u&&<span style={{width:7,height:7,borderRadius:"50%",background:C.dec,animation:"livePulse 2s infinite"}}/>}
        </div>})}</div>
      </div>
    </div>

    {/* ── DECISIONS — full-width horizontal row ── */}
    <Hd sub="Pending approvals requiring your attention" count={MOVES.length}>Decisions</Hd>
    <div style={{display:"grid",gridTemplateColumns:"repeat("+MOVES.length+",1fr)",gap:12}}>
      {MOVES.map(function(m){var actCol=m.actT==="urgent"?C.dec:C.acc;var col=m.sev==="positive"?C.ok:m.sev==="critical"?C.dec:C.warn;return <GlassCard key={m.id} onClick={function(){selMv[1](m)}} sx={{padding:"18px 18px",borderTop:"3px solid "+actCol}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            {m.actT==="urgent"?<AlertTriangle size={14} color={actCol}/>:<Target size={14} color={actCol}/>}
            <span style={{fontSize:10,fontWeight:700,color:actCol,letterSpacing:1}}>{m.actT==="urgent"?"URGENT":"STRATEGIC"}</span>
          </div>
          <SevB s={m.sev}/>
        </div>
        <div style={{fontSize:13,fontWeight:700,lineHeight:1.4,marginBottom:8,...DM}}>{m.act}</div>
        <div style={{fontSize:11,color:C.sub,marginBottom:12}}>{m.ent}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <ConfBar value={getConf(m)} color={getConf(m)>=90?C.ok:getConf(m)>=80?C.biG:C.warn}/>
        </div>
      </GlassCard>})}
    </div>
  </div>);

  // ═══ MOVEMENT DEEP DIVE ═══
  var col=mv.sev==="positive"?C.ok:mv.sev==="critical"?C.dec:C.warn;var actCol=mv.actT==="urgent"?C.dec:C.acc;
  var contribFeeds=[];
  if(mv.opsSignals){mv.opsSignals.forEach(function(os){if(os.fids){var eid=os.entity.toLowerCase().replace(/ /g,"");var edata=ED[eid];if(edata){os.fids.forEach(function(fid){var feed=edata.feeds.find(function(f){return f.fid===fid});if(feed)contribFeeds.push({entity:os.entity,feed:feed})})}}})};
  return (<div>
    <button onClick={function(){selMv[1](null)}} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:C.sub,fontSize:15,marginBottom:18,fontWeight:500}}><ChevronLeft size={18}/>Back to Daily Brief</button>
    <GlassCard glow sx={{marginBottom:28,borderLeft:"4px solid "+col}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:20,fontWeight:700,...DM}}>{mv.ent}</span>{mv.cross&&<Bg color={C.biG}>CROSS-PORTFOLIO</Bg>}<SevB s={mv.sev}/></div>
      </div>
      <div style={{fontSize:22,fontWeight:700,marginBottom:14,lineHeight:1.4,...DM}}>{mv.head}</div>
      <div style={{fontSize:15,color:C.sub,lineHeight:1.8,marginBottom:16,padding:"14px 16px",background:C.bg+"80",borderRadius:12,backdropFilter:"blur(8px)"}}>{mv.body}</div>
      <CXOs m={mv}/>
    </GlassCard>
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Activity size={18} color={C.cE}/><h3 style={{fontSize:18,fontWeight:700,...DM,margin:0}}>Operational Signals by Entity</h3></div>
    <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:32}}>{mv.opsSignals.map(function(os,i){return <GlassCard key={i} sx={{borderLeft:"3px solid "+C.cE,padding:18}}><div style={{fontSize:15,fontWeight:700,color:C.cE,marginBottom:8}}>{os.entity}</div><div style={{fontSize:13,lineHeight:1.7}}>{os.signal}</div>{os.fids&&<div style={{display:"flex",gap:4,flexWrap:"wrap",marginTop:10}}>{os.fids.map(function(fid){return <span key={fid} style={{fontSize:11,padding:"3px 10px",borderRadius:6,background:C.bgP+"80",color:C.acc,fontFamily:"Tahoma,Geneva,sans-serif",border:"1px solid "+C.brdLt}}>{fid}</span>})}</div>}</GlassCard>})}</div>
    {contribFeeds.length>0&&<Fragment><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Database size={18} color={C.ok}/><h3 style={{fontSize:18,fontWeight:700,...DM,margin:0}}>Contributing Data Feeds ({contribFeeds.length})</h3></div><div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:32}}>{contribFeeds.map(function(cf,i){var stCol=cf.feed.st==="alert"?C.err:cf.feed.st==="watch"?C.warn:C.ok;return <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 18px",background:C.bgC+"CC",backdropFilter:"blur(16px)",borderRadius:14,border:"1px solid "+C.brd+"60",borderLeft:"3px solid "+stCol}}>
      <div style={{width:8,height:8,borderRadius:"50%",background:stCol,boxShadow:"0 0 8px "+stCol+"60"}}/>
      <div style={{flex:1}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><Bg color={C.cE}>{cf.entity}</Bg><span style={{fontSize:13,fontWeight:600}}>{cf.feed.name}</span><span style={{fontSize:11,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",background:C.bgP+"80",padding:"2px 8px",borderRadius:4}}>{cf.feed.fid}</span></div>
        <div style={{fontSize:12,color:C.sub}}>{cf.feed.dtl}</div>
      </div>
      <div style={{textAlign:"right"}}><div style={{fontSize:15,fontWeight:700,color:stCol,fontFamily:"Tahoma,Geneva,sans-serif"}}>{cf.feed.val}</div><div style={{fontSize:11,color:C.sub,display:"flex",alignItems:"center",gap:4,justifyContent:"flex-end"}}><LiveDot size={5}/>{cf.feed.ts}</div></div>
    </div>})}</div></Fragment>}
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Globe2 size={18} color={C.cF}/><h3 style={{fontSize:18,fontWeight:700,...DM,margin:0}}>External Signal</h3></div>
    <GlassCard sx={{marginBottom:32,borderLeft:"3px solid "+C.cF}}><div style={{fontSize:15,lineHeight:1.8}}>{mv.extSignal}</div></GlassCard>
    {mv.contribInsights&&mv.contribInsights.length>0&&<Fragment><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Brain size={18} color={C.biG}/><h3 style={{fontSize:18,fontWeight:700,...DM,margin:0}}>AI Insights Contributing</h3></div><div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:32}}>{mv.contribInsights.map(function(ins,i){return <GlassCard key={i} sx={{borderLeft:"3px solid "+C.biG,padding:18}}><div style={{display:"flex",justifyContent:"space-between"}}><div><Bg color={C.cE}>{ins.entity}</Bg><div style={{fontSize:15,fontWeight:600,marginTop:8}}>{ins.title}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:11,color:C.sub}}>Confidence</div><div style={{fontSize:22,fontWeight:700,color:ins.conf>=90?C.ok:C.warn,...DM}}>{ins.conf}%</div></div></div></GlassCard>})}</div></Fragment>}
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Eye size={18} color={C.biG}/><h3 style={{fontSize:18,fontWeight:700,...DM,margin:0}}>Forward Outlook</h3></div>
    <GlassCard sx={{marginBottom:32,background:C.biG+"06",border:"1px solid "+C.biG+"18"}}><div style={{fontSize:15,lineHeight:1.8,fontWeight:500}}>{mv.fwd}</div></GlassCard>
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Target size={18} color={C.err}/><h3 style={{fontSize:18,fontWeight:700,...DM,margin:0}}>Recommended Actions</h3></div>
    <div style={{display:"flex",flexDirection:"column",gap:14}}>{mv.actions.map(function(act,i){return <GlassCard key={i} sx={{borderLeft:"4px solid "+actCol}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><div style={{fontSize:18,fontWeight:700,...DM}}>{act.title}</div><div style={{textAlign:"right"}}><div style={{fontSize:11,color:C.sub}}>AI Confidence</div><div style={{fontSize:22,fontWeight:700,color:act.conf>=90?C.ok:C.warn,...DM}}>{act.conf}%</div></div></div><div style={{fontSize:15,color:C.ok,fontWeight:600,marginBottom:12}}>{act.impact}</div><div style={{display:"flex",gap:8}}><button style={{padding:"9px 24px",borderRadius:12,border:"none",background:"linear-gradient(135deg,"+C.ok+","+C.ok+"DD)",color:C.inv,fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 12px "+C.ok+"40"}}>Approve</button><button style={{padding:"9px 24px",borderRadius:12,border:"1px solid "+C.warn+"60",background:"transparent",color:C.warn,fontSize:13,fontWeight:600,cursor:"pointer"}}>Defer</button><button style={{padding:"9px 24px",borderRadius:12,border:"1px solid "+C.brd+"60",background:"transparent",color:C.sub,fontSize:13,fontWeight:600,cursor:"pointer"}}>Request Briefing</button></div></GlassCard>})}</div>
  </div>);
}

// ═══ THE PULSE ═══
function PgPulse(){
  var selE=useState(null);var sel=selE[0];var feedCat=useState("all");var viewMode=useState("stories");
  var totalFeeds=CO.reduce(function(a,c){return a+c.feeds},0);
  var data=sel?(ED[sel.id]||DFLT):null;
  var filteredFeeds=data?(feedCat[0]==="all"?data.feeds:data.feeds.filter(function(f){return f.cat===feedCat[0]})):[];
  var cats=data?Array.from(new Set(data.feeds.map(function(f){return f.cat}))):[];
  return (<div><Hd sub={CO.length+" entities | "+totalFeeds.toLocaleString()+" live feeds | Health 4.1"} count={CO.length}>The Pulse</Hd>
    {!sel&&<Fragment>
      <GlassCard sx={{marginBottom:28,padding:0,overflow:"hidden"}}>
        <div style={{padding:"16px 26px",borderBottom:"1px solid "+C.brdLt+"60",display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:15,fontWeight:700,...DM}}>Portfolio Map</span><div style={{display:"flex",alignItems:"center",gap:6}}><LiveDot size={5}/><span style={{fontSize:11,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif"}}><LiveNum base={totalFeeds} variance={3} integer color={C.sub}/> feeds</span></div></div>
        <div style={{padding:32,display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center",alignItems:"center",minHeight:300,background:"radial-gradient(ellipse at center,"+C.acc+"06,transparent 70%)"}}>
          {CO.map(function(c){var size=Math.max(52,Math.sqrt(c.rv/1e9)*15);var attn=c.sc<3.2;var fd=(c.rv%7)*0.5;return <div key={c.id} onClick={function(){selE[1](c);feedCat[1]("all")}} style={{width:size,height:size,borderRadius:"50%",background:"radial-gradient(circle at 35% 35%,"+cC(c.cl)+"DD,"+cC(c.cl)+"80)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",position:"relative",boxShadow:attn?"0 0 0 3px "+C.err+", 0 0 20px "+C.err+"30":"0 4px 16px "+C.sH+", 0 0 20px "+cC(c.cl)+"15",transition:"transform 0.3s cubic-bezier(0.4,0,0.2,1)",animation:"floatSlow "+(3+fd)+"s ease-in-out infinite"}} onMouseEnter={function(e){e.currentTarget.style.transform="scale(1.15)"}} onMouseLeave={function(e){e.currentTarget.style.transform="scale(1)"}}>
            <span style={{fontSize:size>60?11:9,fontWeight:700,color:"#fff",textAlign:"center",lineHeight:1.1,textShadow:"0 1px 4px rgba(0,0,0,0.4)"}}>{c.n}</span>
            {size>55&&<span style={{fontSize:8,color:"#fff",opacity:0.85,fontFamily:"Tahoma,Geneva,sans-serif"}}>{c.sc.toFixed(1)}</span>}
            {attn&&<div style={{position:"absolute",top:-2,right:-2,width:12,height:12,borderRadius:"50%",background:C.err,border:"2px solid "+C.bgC,animation:"livePulse 1.5s infinite"}}/>}
          </div>})}
        </div>
      </GlassCard>
      <GlassCard sx={{padding:0,overflow:"hidden"}}><div style={{padding:"16px 26px",borderBottom:"1px solid "+C.brdLt+"60"}}><span style={{fontSize:15,fontWeight:700,...DM}}>Health Matrix</span></div><div style={{maxHeight:440,overflowY:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}><thead><tr style={{background:C.bgP+"60"}}>{["Entity","Score","Status","Revenue","EBITDA","Feeds","CXO"].map(function(h){return <th key={h} style={{textAlign:h==="Entity"||h==="CXO"?"left":"center",padding:"12px 16px",color:C.sub,fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:1.5,position:"sticky",top:0,background:C.bgP,zIndex:1}}>{h}</th>})}</tr></thead><tbody>{CO.map(function(e){return <tr key={e.id} onClick={function(){selE[1](e);feedCat[1]("all")}} style={{borderBottom:"1px solid "+C.brdLt+"40",cursor:"pointer",transition:"background 0.2s"}} onMouseEnter={function(ev){ev.currentTarget.style.background=C.bgP+"60"}} onMouseLeave={function(ev){ev.currentTarget.style.background=""}}><td style={{padding:"12px 16px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><span style={{width:8,height:8,borderRadius:"50%",background:hC(e.hl),boxShadow:"0 0 6px "+hC(e.hl)+"60"}}/><span style={{fontWeight:600}}>{e.n}</span></div></td><td style={{textAlign:"center"}}><span style={{fontWeight:700,color:pf(e.sc),fontFamily:"Tahoma,Geneva,sans-serif"}}>{e.sc.toFixed(1)}</span></td><td style={{textAlign:"center"}}><Bg color={hC(e.hl)}>{e.hl}</Bg></td><td style={{textAlign:"center",color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",fontSize:12}}>{ae(e.rv)}</td><td style={{textAlign:"center",color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",fontSize:12}}>{ae(e.eb)}</td><td style={{textAlign:"center",color:C.ok,fontFamily:"Tahoma,Geneva,sans-serif",fontSize:12}}>{e.feeds.toLocaleString()}</td><td style={{padding:"12px 16px",fontSize:12}}>{e.cxo}</td></tr>})}</tbody></table></div></GlassCard>
    </Fragment>}
    {sel&&<div>
      <button onClick={function(){selE[1](null)}} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:C.sub,fontSize:15,marginBottom:18,fontWeight:500}}><ChevronLeft size={18}/>Back to Pulse</button>
      <GlassCard glow sx={{marginBottom:28}}>
        <div style={{display:"flex",justifyContent:"space-between"}}><div style={{display:"flex",gap:16,alignItems:"center"}}><div style={{width:56,height:56,borderRadius:"50%",background:"radial-gradient(circle at 35% 35%,"+cC(sel.cl)+"DD,"+cC(sel.cl)+"80)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px "+cC(sel.cl)+"40"}}><span style={{color:"#fff",fontWeight:700,fontSize:18}}>{sel.n.substring(0,2)}</span></div><div><h1 style={{fontSize:28,fontWeight:700,margin:0,...DM}}>{sel.n}</h1><div style={{display:"flex",gap:8,marginTop:8}}><Bg color={cC(sel.cl)}>{sel.cl}</Bg><Bg color={hC(sel.hl)}>{sel.hl}</Bg></div></div></div><div style={{textAlign:"right"}}><div style={{fontSize:11,color:C.sub,letterSpacing:1}}>HEALTH</div><div style={{fontSize:42,fontWeight:700,color:pf(sel.sc),...DM}}>{sel.sc.toFixed(1)}</div></div></div>
        <div style={{display:"flex",gap:12,marginTop:20,flexWrap:"wrap"}}><Met label="Monthly Rev" value={ae(sel.rv/12)} live/><Met label="Monthly EBITDA" value={ae(sel.eb/12)}/><Met label="Live Feeds" value={sel.feeds.toLocaleString()} color={C.ok} live/><Met label="AI Insights" value={String(data.insights.length)} color={C.biG}/></div>
        <div style={{marginTop:16}}><CXO name={sel.cxo} role={sel.cxoR}/></div>
      </GlassCard>
      <div style={{display:"flex",gap:4,marginBottom:28,background:C.bgP+"60",borderRadius:14,padding:4,border:"1px solid "+C.brdLt+"40",backdropFilter:"blur(12px)"}}>{[{id:"stories",lb:"Intelligence Stories",ct:data.insights.length},{id:"feeds",lb:"All Data Feeds",ct:sel.feeds},{id:"insights",lb:"All AI Insights",ct:data.insights.length}].map(function(v){return <button key={v.id} onClick={function(){viewMode[1](v.id)}} style={{flex:1,padding:"12px 18px",borderRadius:12,border:"none",fontSize:13,fontWeight:viewMode[0]===v.id?700:500,background:viewMode[0]===v.id?C.bgC+"EE":"transparent",color:viewMode[0]===v.id?C.h1:C.sub,cursor:"pointer",transition:"all 0.3s",boxShadow:viewMode[0]===v.id?"0 2px 12px "+C.sL:"none"}}>{v.lb} ({typeof v.ct==="number"&&v.ct>100?v.ct.toLocaleString():v.ct})</button>})}</div>
      {viewMode[0]==="stories"&&<div>
        <Hd sub={data.insights.length+" active intelligence threads"} count={data.insights.length}>Intelligence Chain</Hd>
        <div style={{display:"flex",flexDirection:"column",gap:24,marginBottom:28}}>
          {data.insights.map(function(ins){
            var insCol=ins.sev==="positive"?C.ok:ins.sev==="critical"||ins.sev==="urgent"?C.err:ins.sev==="watch"||ins.sev==="medium"?C.warn:C.ok;
            var srcFeeds=data.feeds.filter(function(f){return ins.fids.indexOf(f.fid)>=0});
            var link=data.links.find(function(lk){return lk.insight.toLowerCase().indexOf(ins.title.toLowerCase().substring(0,15))>=0});
            var action=data.actions.length>0?data.actions[data.insights.indexOf(ins)]:null;
            return <GlassCard key={ins.id} sx={{padding:0,overflow:"hidden",borderLeft:"4px solid "+insCol}}>
              <div style={{padding:"20px 24px",background:insCol+"05",borderBottom:"1px solid "+C.brdLt+"40"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><Brain size={16} color={insCol}/><SevB s={ins.sev}/><span style={{fontSize:11,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif"}}>AI Confidence</span><span style={{fontSize:15,fontWeight:700,color:ins.conf>=90?C.ok:C.warn,...DM}}>{ins.conf}%</span></div><div style={{fontSize:18,fontWeight:700,color:C.h1,lineHeight:1.4,...DM}}>{ins.title}</div><div style={{fontSize:13,color:C.sub,lineHeight:1.7,marginTop:8}}>{ins.dtl}</div></div></div>
              </div>
              <div style={{padding:"20px 24px"}}>
                <div style={{marginBottom:18}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:12}}><Database size={14} color={C.cE}/><span style={{fontSize:11,fontWeight:700,color:C.cE,letterSpacing:1}}>DATA FEEDS DRIVING THIS INSIGHT</span></div>
                  <div style={{display:"grid",gridTemplateColumns:srcFeeds.length>2?"1fr 1fr":"1fr",gap:8}}>
                    {srcFeeds.map(function(f){var stCol=f.st==="alert"?C.err:f.st==="watch"?C.warn:C.ok;return <div key={f.fid} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.bgP+"60",borderRadius:12,borderLeft:"3px solid "+stCol,backdropFilter:"blur(8px)"}}>
                      <div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:12,fontWeight:600}}>{f.name}</span><span style={{fontSize:10,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",background:C.bgC+"80",padding:"2px 6px",borderRadius:4}}>{f.fid}</span></div><div style={{fontSize:11,color:C.sub,marginTop:3}}>{f.dtl}</div></div>
                      <div style={{textAlign:"right",flexShrink:0}}><div style={{fontSize:15,fontWeight:700,color:stCol,fontFamily:"Tahoma,Geneva,sans-serif"}}>{f.val}</div><div style={{fontSize:10,color:C.sub,display:"flex",alignItems:"center",gap:3}}><LiveDot size={4}/>{f.ts}</div></div>
                    </div>})}
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8,margin:"4px 0 18px 20px"}}><div style={{width:2,height:24,background:C.brd+"60"}}/><ArrowDownRight size={16} color={C.acc}/><span style={{fontSize:11,color:C.sub,fontStyle:"italic"}}>leads to</span></div>
                {link&&<div style={{marginBottom:18}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:12}}><GitBranch size={14} color={C.cF}/><span style={{fontSize:11,fontWeight:700,color:C.cF,letterSpacing:1}}>CROSS-PORTFOLIO CONNECTION</span></div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                    <div style={{padding:"12px 14px",background:C.cF+"06",borderRadius:12,borderLeft:"3px solid "+C.cF}}><div style={{fontSize:10,fontWeight:700,color:C.cF,marginBottom:4,letterSpacing:1}}>EXTERNAL SIGNAL</div><div style={{fontSize:13,fontWeight:500}}>{link.ext}</div></div>
                    <div style={{padding:"12px 14px",background:C.cE+"06",borderRadius:12,borderLeft:"3px solid "+C.cE}}><div style={{fontSize:10,fontWeight:700,color:C.cE,marginBottom:4,letterSpacing:1}}>PORTFOLIO IMPACT</div>{link.portfolio.map(function(p,j){return <div key={j} style={{fontSize:12,display:"flex",alignItems:"center",gap:4}}><ArrowRight size={10} color={C.cE}/>{p}</div>})}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8,margin:"14px 0 6px 20px"}}><div style={{width:2,height:24,background:C.brd+"60"}}/><ArrowDownRight size={16} color={C.acc}/><span style={{fontSize:11,color:C.sub,fontStyle:"italic"}}>therefore</span></div>
                </div>}
                {action&&<div style={{padding:"16px 18px",background:C.err+"05",borderRadius:14,border:"1px solid "+C.err+"15"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}><Target size={14} color={C.err}/><span style={{fontSize:11,fontWeight:700,color:C.err,letterSpacing:1}}>RECOMMENDED ACTION</span></div>
                    <div style={{display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:11,color:C.sub}}>AI</span><span style={{fontSize:15,fontWeight:700,color:action.conf>=90?C.ok:C.warn,...DM}}>{action.conf}%</span></div>
                  </div>
                  <div style={{fontSize:16,fontWeight:700,marginBottom:6,...DM}}>{action.title}</div>
                  <div style={{fontSize:13,color:C.ok,fontWeight:600,marginBottom:12}}>{action.impact}</div>
                  <div style={{display:"flex",gap:8}}><button style={{padding:"8px 20px",borderRadius:10,border:"none",background:"linear-gradient(135deg,"+C.ok+","+C.ok+"DD)",color:C.inv,fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 12px "+C.ok+"40"}}>Approve</button><button style={{padding:"8px 20px",borderRadius:10,border:"1px solid "+C.warn+"60",background:"transparent",color:C.warn,fontSize:12,fontWeight:600,cursor:"pointer"}}>Defer</button><button style={{padding:"8px 20px",borderRadius:10,border:"1px solid "+C.brd+"60",background:"transparent",color:C.sub,fontSize:12,fontWeight:600,cursor:"pointer"}}>Request Briefing</button></div>
                </div>}
              </div>
            </GlassCard>
          })}
        </div>
        {(function(){var usedFids=[];data.insights.forEach(function(ins){usedFids=usedFids.concat(ins.fids)});var monFeeds=data.feeds.filter(function(f){return usedFids.indexOf(f.fid)<0});if(monFeeds.length===0)return null;return <div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Radio size={16} color={C.sub}/><h3 style={{fontSize:15,fontWeight:700,color:C.sub,margin:0}}>Monitoring ({monFeeds.length} feeds, no action required)</h3></div>
          <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}><button onClick={function(){feedCat[1]("all")}} style={{padding:"6px 14px",borderRadius:8,border:"1px solid "+(feedCat[0]==="all"?C.acc:C.brd+"60"),fontSize:11,fontWeight:700,background:feedCat[0]==="all"?C.acc:C.bgC+"80",color:feedCat[0]==="all"?C.inv:C.sub,cursor:"pointer",letterSpacing:0.5}}>All</button>{cats.map(function(cat){return <button key={cat} onClick={function(){feedCat[1](cat)}} style={{padding:"6px 14px",borderRadius:8,border:"1px solid "+(feedCat[0]===cat?C.acc:C.brd+"60"),fontSize:11,fontWeight:700,background:feedCat[0]===cat?C.acc:C.bgC+"80",color:feedCat[0]===cat?C.inv:C.sub,cursor:"pointer",letterSpacing:0.5}}>{cat}</button>})}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{(feedCat[0]==="all"?monFeeds:monFeeds.filter(function(f){return f.cat===feedCat[0]})).map(function(f){var stCol=f.st==="alert"?C.err:f.st==="watch"?C.warn:C.ok;return <div key={f.fid} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",background:C.bgC+"CC",backdropFilter:"blur(12px)",borderRadius:12,border:"1px solid "+C.brd+"40",borderLeft:"2px solid "+stCol}}>
            <div style={{flex:1}}><div style={{fontSize:12,fontWeight:600}}>{f.name}</div><div style={{fontSize:10,color:C.sub}}>{f.dtl}</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:700,color:stCol,fontFamily:"Tahoma,Geneva,sans-serif"}}>{f.val}</div><div style={{fontSize:10,color:C.sub,display:"flex",alignItems:"center",gap:3}}><LiveDot size={4}/>{f.ts}</div></div>
          </div>})}</div>
        </div>})()}
      </div>}
      {viewMode[0]==="feeds"&&<div>
        <Hd sub={"Showing latest "+data.feeds.length+" of "+sel.feeds.toLocaleString()+" total feeds"} count={data.feeds.length}>All Data Feeds</Hd>
        <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap"}}><button onClick={function(){feedCat[1]("all")}} style={{padding:"7px 16px",borderRadius:10,border:"1px solid "+(feedCat[0]==="all"?C.acc:C.brd+"60"),fontSize:12,fontWeight:700,background:feedCat[0]==="all"?C.acc:C.bgC+"80",color:feedCat[0]==="all"?C.inv:C.sub,cursor:"pointer",letterSpacing:0.5}}>All ({data.feeds.length})</button>{cats.map(function(cat){var catCount=data.feeds.filter(function(f){return f.cat===cat}).length;return <button key={cat} onClick={function(){feedCat[1](cat)}} style={{padding:"7px 16px",borderRadius:10,border:"1px solid "+(feedCat[0]===cat?C.acc:C.brd+"60"),fontSize:12,fontWeight:700,background:feedCat[0]===cat?C.acc:C.bgC+"80",color:feedCat[0]===cat?C.inv:C.sub,cursor:"pointer",letterSpacing:0.5}}>{cat} ({catCount})</button>})}</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>{filteredFeeds.map(function(f){var stCol=f.st==="alert"?C.err:f.st==="watch"?C.warn:C.ok;var linkedIns=data.insights.filter(function(ins){return ins.fids.indexOf(f.fid)>=0});return <div key={f.fid} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 18px",background:C.bgC+"CC",backdropFilter:"blur(16px)",borderRadius:14,border:"1px solid "+C.brd+"40",borderLeft:"3px solid "+stCol}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:stCol,boxShadow:"0 0 8px "+stCol+"60",flexShrink:0}}/>
          <div style={{flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span style={{fontSize:13,fontWeight:600}}>{f.name}</span><span style={{fontSize:11,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",background:C.bgP+"80",padding:"2px 8px",borderRadius:4}}>{f.fid}</span><Bg color={C.sub}>{f.cat}</Bg></div>
            <div style={{fontSize:12,color:C.sub}}>{f.dtl}</div>
            {linkedIns.length>0&&<div style={{display:"flex",gap:4,marginTop:6}}>{linkedIns.map(function(ins){return <span key={ins.id} style={{fontSize:10,padding:"3px 10px",borderRadius:6,background:C.biG+"10",color:C.biG,fontWeight:700,border:"1px solid "+C.biG+"15"}}>Insight: {ins.title.substring(0,30)}...</span>})}</div>}
          </div>
          <div style={{textAlign:"right",flexShrink:0}}><div style={{fontSize:15,fontWeight:700,color:stCol,fontFamily:"Tahoma,Geneva,sans-serif"}}>{f.val}</div><div style={{fontSize:11,color:C.sub,display:"flex",alignItems:"center",gap:4,justifyContent:"flex-end"}}><LiveDot size={4}/>{f.ts}</div></div>
        </div>})}</div>
      </div>}
      {viewMode[0]==="insights"&&<div>
        <Hd sub={data.insights.length+" active insights from "+sel.feeds.toLocaleString()+" feeds"} count={data.insights.length}>All AI Insights</Hd>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>{data.insights.map(function(ins){var insCol=ins.sev==="positive"?C.ok:ins.sev==="critical"||ins.sev==="urgent"?C.err:ins.sev==="watch"||ins.sev==="medium"?C.warn:C.ok;var srcFeeds=data.feeds.filter(function(f){return ins.fids.indexOf(f.fid)>=0});var link=data.links.find(function(lk){return lk.insight.toLowerCase().indexOf(ins.title.toLowerCase().substring(0,15))>=0});return <GlassCard key={ins.id} sx={{borderLeft:"4px solid "+insCol}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
            <div><div style={{fontSize:18,fontWeight:700,marginBottom:8,...DM}}>{ins.title}</div><SevB s={ins.sev}/></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:11,color:C.sub}}>Confidence</div><div style={{fontSize:26,fontWeight:700,color:ins.conf>=90?C.ok:C.warn,...DM}}>{ins.conf}%</div></div>
          </div>
          <div style={{fontSize:13,color:C.sub,lineHeight:1.7,marginBottom:14}}>{ins.dtl}</div>
          <div style={{marginBottom:14}}><div style={{fontSize:11,fontWeight:700,color:C.cE,letterSpacing:1,marginBottom:8}}>SOURCE FEEDS</div><div style={{display:"grid",gridTemplateColumns:srcFeeds.length>1?"1fr 1fr":"1fr",gap:8}}>{srcFeeds.map(function(f){var stCol=f.st==="alert"?C.err:f.st==="watch"?C.warn:C.ok;return <div key={f.fid} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",background:C.bgP+"60",borderRadius:10,borderLeft:"2px solid "+stCol}}><div style={{flex:1}}><div style={{fontSize:12,fontWeight:600}}>{f.name}</div><div style={{fontSize:10,color:C.sub}}>{f.fid}</div></div><div style={{fontSize:13,fontWeight:700,color:stCol,fontFamily:"Tahoma,Geneva,sans-serif"}}>{f.val}</div></div>})}</div></div>
          {link&&<div style={{padding:"12px 14px",background:C.cF+"06",borderRadius:12,borderLeft:"3px solid "+C.cF}}><div style={{fontSize:11,fontWeight:700,color:C.cF,letterSpacing:1,marginBottom:6}}>CROSS-PORTFOLIO LINK</div><div style={{fontSize:13}}>{link.ext}</div><div style={{display:"flex",gap:4,marginTop:6}}>{link.portfolio.map(function(p,j){return <span key={j} style={{fontSize:11,display:"flex",alignItems:"center",gap:3}}><ArrowRight size={10} color={C.cE}/>{p}</span>})}</div></div>}
        </GlassCard>})}</div>
      </div>}
    </div>}
  </div>);
}

// ═══ THE WEB ═══
function PgWeb(){var ar=WEB.filter(function(o){return o.needsAction});return (<div><Hd sub={WEB.length+" value chains"} count={WEB.length}>The Web</Hd><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:32}}>{[{l:"Identified",v:"47.1",c:C.acc,base:47.1,va:0.01},{l:"Realized",v:"9.9",c:C.ok,base:9.9,va:0.005},{l:"Pipeline",v:"37.2",c:C.info,base:37.2,va:0.008},{l:"Action Required",v:String(ar.length),c:C.err}].map(function(x){return <GlassCard key={x.l} sx={{padding:20,textAlign:"center",background:x.c===C.err?C.err+"06":undefined}}><div style={{fontSize:10,color:C.sub,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,marginBottom:8}}>{x.l}</div><div style={{fontSize:32,fontWeight:700,color:x.c,...DM}}>{x.base?<span>AED <LiveNum base={x.base} variance={x.va} decimals={1} color={x.c}/>B</span>:x.v}</div></GlassCard>})}</div><div style={{display:"flex",flexDirection:"column",gap:18}}>{WEB.map(function(o){var stCol=o.st==="action-required"?C.err:o.st==="executing"?C.ok:C.info;return <GlassCard key={o.id} sx={{borderLeft:"3px solid "+stCol}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}><div><div style={{fontSize:18,fontWeight:700,marginBottom:6,...DM}}>{o.title}</div><div style={{display:"flex",gap:6}}><Bg color={stCol}>{o.st}</Bg>{o.needsAction&&<Bg color={C.err}>ACTION REQUIRED</Bg>}</div></div><div style={{fontSize:28,fontWeight:700,color:C.acc,...DM}}>{o.value}</div></div><div style={{fontSize:13,color:C.sub,lineHeight:1.8,marginBottom:16}}>{o.desc}</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:16}}>{[{l:"IDENTIFIED",v:o.ident,c:C.sub},{l:"REALIZED",v:o.real,c:C.ok},{l:"PIPELINE",v:o.pipe,c:C.info}].map(function(x){return <div key={x.l} style={{padding:"14px 16px",background:x.c+"06",borderRadius:12,textAlign:"center",border:"1px solid "+x.c+"12"}}><div style={{fontSize:10,fontWeight:700,color:x.c,letterSpacing:1}}>{x.l}</div><div style={{fontSize:18,fontWeight:700,color:x.c,...DM,marginTop:4}}>{x.v}</div></div>})}</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{o.en.map(function(e){return <Bg key={e} color={C.acc}>{e}</Bg>})}</div>{o.needsAction&&<div style={{padding:"10px 16px",background:C.err+"06",borderRadius:10,border:"1px solid "+C.err+"18",fontSize:12,fontWeight:600,color:C.err,maxWidth:280}}>{o.action}</div>}</div></GlassCard>})}</div></div>)}

// ═══ THE WORLD ═══
function PgWorld(){var catF=useState("all");var cat=catF[0];var cats=["all","Geopolitics","Trade","Technology","Energy","Aviation","Regulation","Climate","Healthcare","Finance"];var filtered=cat==="all"?WORLD:WORLD.filter(function(f){return f.cat===cat});return (<div><Hd sub="2,400+ global | 340+ regional | 180+ UAE channels" count={WORLD.length}>The World</Hd><GlassCard sx={{marginBottom:22,padding:14}}>
  <div style={{display:"flex",alignItems:"center",gap:10}}><LiveDot/><span style={{fontSize:13,fontWeight:700}}>Live Intelligence Feed</span><span style={{fontSize:12,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",marginLeft:"auto"}}><LiveNum base={2847} variance={2} integer color={C.sub}/> signals</span></div>
</GlassCard><div style={{display:"flex",gap:4,marginBottom:22,flexWrap:"wrap"}}>{cats.map(function(c){return <button key={c} onClick={function(){catF[1](c)}} style={{padding:"8px 16px",borderRadius:12,border:"1px solid "+(cat===c?C.acc:C.brd+"60"),fontSize:12,fontWeight:700,background:cat===c?C.acc:C.bgC+"80",color:cat===c?C.inv:C.sub,cursor:"pointer",textTransform:"capitalize",letterSpacing:0.5,backdropFilter:"blur(8px)"}}>{c}</button>})}</div><div style={{display:"flex",flexDirection:"column",gap:16}}>{filtered.map(function(f){var sevCol=f.sev==="critical"?C.dec:f.sev==="positive"?C.ok:f.sev==="high"?C.err:C.warn;return <GlassCard key={f.id} sx={{borderLeft:"3px solid "+sevCol}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><SevB s={f.sev}/><Bg color={C.sub}>{f.cat}</Bg><Bg color={C.info}>{f.rg}</Bg><span style={{fontSize:11,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif"}}>{f.src} -- {f.ts} ago</span></div><div style={{fontSize:18,fontWeight:700,...DM}}>{f.title}</div></div><div style={{textAlign:"right",marginLeft:18,padding:"10px 16px",background:C.bgP+"60",borderRadius:12,backdropFilter:"blur(8px)"}}><div style={{fontSize:10,color:C.sub,letterSpacing:1}}>RELEVANCE</div><div style={{fontSize:24,fontWeight:700,color:f.rel>=90?C.ok:f.rel>=80?C.warn:C.sub,...DM}}>{f.rel}%</div></div></div><div style={{padding:"12px 16px",background:C.acc+"05",borderRadius:12,border:"1px solid "+C.acc+"12"}}><div style={{fontSize:10,fontWeight:700,color:C.acc,letterSpacing:1,marginBottom:6}}>PORTFOLIO IMPACT</div><div style={{fontSize:13,lineHeight:1.7,marginBottom:10}}>{f.impact}</div><div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{f.ent.map(function(e){return <Bg key={e} color={C.acc}>{e}</Bg>})}</div></div></GlassCard>})}</div></div>)}

// ═══ THE HORIZON ═══
function PgHorizon(){var selS=useState(SCEN[0]);var sel=selS[0];var customS=useState(false);var custom=customS[0];var recsS=useState(false);var txtS=useState("");var oilS=useState(0);var rateS=useState(0);var tradeS=useState(0);var cFin=useMemo(function(){var rv=(oilS[0]*-0.3+rateS[0]*-0.15+tradeS[0]*0.2)*1e9;return{r:rv*4,p:rv*1.6,g:(oilS[0]*-0.02+tradeS[0]*0.01)*10}},[oilS[0],rateS[0],tradeS[0]]);var fin=custom?cFin:sel.fin;return (<div><Hd sub={SCEN.length+" pre-computed + custom (voice/text)"} count={SCEN.length}>The Horizon</Hd><div style={{display:"flex",gap:6,marginBottom:22,flexWrap:"wrap"}}>{SCEN.map(function(sc){return <button key={sc.id} onClick={function(){selS[1](sc);customS[1](false);recsS[1](false)}} style={{padding:"9px 16px",borderRadius:12,border:"1px solid "+(!custom&&sel.id===sc.id?C.acc:C.brd+"60"),background:!custom&&sel.id===sc.id?C.acc:C.bgC+"80",color:!custom&&sel.id===sc.id?C.inv:C.sub,fontSize:12,fontWeight:600,cursor:"pointer",transition:"all 0.3s",backdropFilter:"blur(8px)"}}>{sc.nm}</button>})}<button onClick={function(){customS[1](true);recsS[1](false)}} style={{padding:"9px 16px",borderRadius:12,border:"1px solid "+(custom?C.acc:C.brd+"60"),background:custom?C.acc:C.bgC+"80",color:custom?C.inv:C.sub,fontSize:12,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:5,backdropFilter:"blur(8px)"}}><Sliders size={12}/>Custom</button></div>{custom&&<GlassCard sx={{marginBottom:22,background:C.bgP+"60",border:"1px solid "+C.biG+"18"}}><div style={{display:"flex",gap:12,marginBottom:18}}><textarea value={txtS[0]} onChange={function(e){txtS[1](e.target.value)}} placeholder="Describe your scenario..." style={{flex:1,padding:"14px 18px",borderRadius:14,border:"1px solid "+C.brd+"60",background:C.bgC+"80",color:C.ink,fontSize:15,outline:"none",minHeight:60,resize:"vertical",fontFamily:"inherit",backdropFilter:"blur(8px)"}}/><button style={{width:54,height:54,borderRadius:"50%",background:"linear-gradient(135deg,"+C.err+","+C.err+"BB)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",alignSelf:"flex-end",flexShrink:0,boxShadow:"0 4px 20px "+C.err+"40"}}><Mic size={22} color={C.inv}/></button></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:20}}>{[{l:"Oil (%)",v:oilS[0],set:oilS[1],mn:-50,mx:50,sfx:"%"},{l:"Rates (bps)",v:rateS[0],set:rateS[1],mn:-200,mx:200,sfx:" bps"},{l:"Trade (%)",v:tradeS[0],set:tradeS[1],mn:-30,mx:30,sfx:"%"}].map(function(s){return <div key={s.l}><label style={{fontSize:11,fontWeight:700,color:C.sub,display:"block",marginBottom:8,letterSpacing:1}}>{s.l}</label><input type="range" min={s.mn} max={s.mx} value={s.v} onChange={function(e){s.set(+e.target.value)}} style={{width:"100%"}}/><div style={{fontSize:16,fontWeight:700,color:s.v<0?C.err:s.v>0?C.ok:C.sub,textAlign:"center",marginTop:6,fontFamily:"Tahoma,Geneva,sans-serif"}}>{s.v>0?"+":""}{s.v}{s.sfx}</div></div>})}</div></GlassCard>}<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:22}}><GlassCard><h3 style={{fontSize:24,fontWeight:700,margin:"0 0 10px",...DM}}>{custom?"Custom":sel.nm}</h3>{!custom&&<div style={{display:"flex",gap:8,marginBottom:14}}><Bg color={C.warn}>P: {sel.pr}</Bg><Bg color={sel.im==="Critical"?C.err:sel.im==="Favorable"?C.ok:C.warn}>{sel.im}</Bg></div>}<button onClick={function(){recsS[1](true)}} style={{padding:"14px 24px",borderRadius:14,border:"none",background:"linear-gradient(135deg,"+C.acc+","+C.accDk+")",color:C.inv,fontSize:15,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:8,width:"100%",justifyContent:"center",marginTop:18,boxShadow:"0 4px 20px "+C.acc+"40"}}><Brain size={16}/>Generate Recommendations</button></GlassCard><GlassCard><div style={{fontSize:16,fontWeight:700,marginBottom:18,...DM}}>Financial Impact</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>{[{l:"EOY Revenue",b:492e9,i:fin.r},{l:"EOY Profit",b:48e9,i:fin.p},{l:"GDP Contribution",b:63.2,i:fin.g,isG:true}].map(function(p){var neg=p.i<0;return <div key={p.l} style={{padding:16,background:C.bgP+"60",borderRadius:14,border:"1px solid "+C.brdLt+"40"}}><div style={{fontSize:10,color:C.sub,fontWeight:700,marginBottom:8,textTransform:"uppercase",letterSpacing:1}}>{p.l}</div>{p.isG?<Fragment><div style={{fontSize:26,fontWeight:700,...DM}}>{p.b}%</div><div style={{fontSize:13,fontWeight:700,color:p.i>=0?C.ok:C.err,fontFamily:"Tahoma,Geneva,sans-serif"}}>{p.i>=0?"+":""}{p.i.toFixed(1)}pp</div></Fragment>:<Fragment><div style={{fontSize:26,fontWeight:700,...DM}}>{ae(p.b+p.i)}</div><div style={{fontSize:13,fontWeight:700,color:neg?C.err:C.ok,fontFamily:"Tahoma,Geneva,sans-serif"}}>{neg?"-":"+"}{ae(p.i)}</div></Fragment>}</div>})}</div></GlassCard></div>{recsS[0]&&<div style={{marginTop:22}}><Hd>AI Recommendations</Hd><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}><GlassCard glow sx={{borderLeft:"3px solid "+C.biG}}><Bg color={C.biG}>STRATEGIC</Bg><div style={{fontSize:18,fontWeight:700,margin:"12px 0 10px",...DM}}>Infrastructure-led growth</div><div style={{fontSize:13,color:C.sub,lineHeight:1.8,marginBottom:12}}>AD Ports Phase 2 + KEZAD Zone 4 + TAQA renewables. Abu Dhabi as Asia-Europe hub.</div><div style={{fontSize:12,fontWeight:600,color:C.ok}}>+0.6pp GDP Contribution. 20K+ jobs.</div></GlassCard><GlassCard glow sx={{borderLeft:"3px solid "+C.info}}><Bg color={C.info}>TACTICAL</Bg><div style={{fontSize:18,fontWeight:700,margin:"12px 0 10px",...DM}}>National resilience</div><div style={{fontSize:13,color:C.sub,lineHeight:1.8,marginBottom:12}}>Food reserves (AED 2.1B). Etihad fuel via TAQA (AED 800M). Steel overflow.</div><div style={{fontSize:12,fontWeight:600,color:C.ok}}>AED 4.8B risk mitigation.</div></GlassCard></div></div>}</div>)}

// ═══ THE COMMAND ═══
function PgCommand(){return <div><Hd sub="GCEO decisions" count={MOVES.length}>The Command</Hd><div style={{display:"flex",flexDirection:"column",gap:16}}>{MOVES.map(function(m){var actCol=m.actT==="urgent"?C.dec:C.acc;return <GlassCard key={m.id} sx={{borderLeft:"3px solid "+actCol}}><SevB s={m.sev}/><h3 style={{fontSize:18,fontWeight:700,margin:"8px 0 0",...DM}}>{m.act}</h3><div style={{fontSize:13,color:C.sub,marginTop:6,marginBottom:12}}>{m.ent}</div><div style={{padding:"12px 16px",background:C.biG+"06",borderRadius:12,border:"1px solid "+C.biG+"15",marginBottom:14}}><div style={{fontSize:12,lineHeight:1.7}}>{m.fwd}</div></div><CXOs m={m}/><div style={{display:"flex",gap:8,marginTop:14}}><button style={{padding:"9px 24px",borderRadius:12,border:"none",background:"linear-gradient(135deg,"+C.ok+","+C.ok+"DD)",color:C.inv,fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 12px "+C.ok+"40"}}>Approve</button><button style={{padding:"9px 24px",borderRadius:12,border:"1px solid "+C.warn+"60",background:"transparent",color:C.warn,fontSize:13,fontWeight:600,cursor:"pointer"}}>Defer</button><button style={{padding:"9px 24px",borderRadius:12,border:"1px solid "+C.brd+"60",background:"transparent",color:C.sub,fontSize:13,fontWeight:600,cursor:"pointer"}}>Request Briefing</button></div></GlassCard>})}</div></div>}

// ═══ THE ORBIT ═══
var OB_SECTORS=[
  {id:"energy",n:"TAQA",color:C.cE,angle:45,health:0.92,label:"Energy & Utilities"},
  {id:"food",n:"Silal",color:C.cF,angle:135,health:0.78,label:"Food & Agriculture"},
  {id:"realestate",n:"Modon",color:C.cR,angle:225,health:0.85,label:"Real Estate"},
  {id:"transport",n:"AD Ports",color:C.cTr,angle:315,health:0.83,label:"Transport & Logistics"},
];
var OB_TL=[
  {time:0,label:"06:14 AM",event:"TRIGGER",type:"trigger",sector:null,title:"Extreme Heat Event Forecast",detail:"52C for 12 consecutive days. Nexus initiates cross-portfolio cascade analysis."},
  {time:3,label:"+3 min",event:"DETECT",type:"detect",sector:"energy",title:"Grid Capacity Breach Predicted",detail:"TAQA grid model: cooling demand exceeds generation by 8% on days 4-7. Load-shedding risk."},
  {time:4,label:"+4 min",event:"DETECT",type:"detect",sector:"food",title:"Cold Chain Cost Spike",detail:"Silal refrigeration costs projected +40%. 3 outdoor operations face crop stress. 22-day runway."},
  {time:5,label:"+5 min",event:"DETECT",type:"detect",sector:"realestate",title:"Construction Sites Flagged",detail:"Modon: 3 active sites must halt outdoor work above 50C. 12-18 day delay, AED 22M exposure."},
  {time:6,label:"+6 min",event:"DETECT",type:"detect",sector:"transport",title:"Delivery Network Infeasible",detail:"AD Ports daytime delivery windows shrink to 4 hours. Route plans cannot fulfill commitments."},
  {time:8,label:"+8 min",event:"RESPOND",type:"respond",sector:"energy",title:"Reserve Generation Activated",detail:"TAQA AI: load-shedding priority matrix. 3 backup generators queued. 2 maintenance deferrals."},
  {time:10,label:"+10 min",event:"RESPOND",type:"respond",sector:"food",title:"Supply Chain Secured",detail:"Silal pre-orders additional refrigeration. Accelerated harvest on at-risk crops."},
  {time:12,label:"+12 min",event:"RESPOND",type:"respond",sector:"realestate",title:"Night Construction Planned",detail:"Modon: 2 of 3 sites feasible for night shift. Contractor penalty renegotiation drafted."},
  {time:15,label:"+15 min",event:"RESPOND",type:"respond",sector:"transport",title:"Network Rebuilt for Night Ops",detail:"AD Ports: 78% of deliveries shifted to 8PM-6AM. Additional drivers from reserve pool."},
  {time:17,label:"06:31 AM",event:"DECIDE",type:"decide",sector:null,title:"CEO Decision: Activate Climate Protocol",detail:"One voice command. Four companies coordinated. Cost: AED 85M. Without coordination: AED 210M."},
];
var OB_CONN=[{from:"energy",to:"realestate",label:"District cooling"},{from:"energy",to:"food",label:"Refrigeration priority"},{from:"transport",to:"food",label:"Night delivery"},{from:"realestate",to:"transport",label:"Material rerouting"}];
var OB_SIGNALS={0:{energy:["Grid load forecast: 94% peak","District cooling reserve: 11% spare"],food:["Cold chain risk: 18 reefers flagged"],transport:["Route heat exposure: 62% daytime"]},1:{energy:["Generation headroom: -8%","Cooling utilization: 89% to 97%"],food:["Critical refrigeration: 31 MW required"]},2:{food:["Cold room drift: +1.8C projected","At-risk inventory: 22-day runway"],energy:["Power priority: cold chain raised to P1"]},3:{realestate:["3 sites above heat stop threshold","Delay exposure: AED 22M","HVAC surge: +16% load"]},4:{transport:["Viable daytime window: 4 hours","Fleet heat risk: 46 vehicles flagged"],food:["Chilled routes prioritised"]},5:{energy:["Backup generation: 3 units queued","Load shedding prevention: 81/100"]},6:{food:["Additional cooling: +18% contracted","Harvest acceleration: 2 crop groups"]},7:{realestate:["Night shift feasibility: 2/3 sites","Contractor readiness: 87%"]},8:{transport:["Routes shifted to night: 78%","Reserve drivers: +24 activated"]},9:{energy:["Grid breach avoided: 92%"],food:["Perishable loss avoided: AED 34M"],realestate:["Delay reduced: AED 15M saved"],transport:["SLA preserved: 88% continuity"]}};

function PgOrbit(){
  var stepS=useState(-1);var step=stepS[0];var playS=useState(false);var tickS=useState(0);var intRef=useRef(null);
  useEffect(function(){var t=setInterval(function(){tickS[1](function(p){return p+1})},50);return function(){clearInterval(t)}},[]);
  useEffect(function(){if(!playS[0])return;intRef.current=setInterval(function(){stepS[1](function(p){if(p>=OB_TL.length-1){playS[1](false);return p}return p+1})},4000);return function(){clearInterval(intRef.current)}},[playS[0]]);
  var cx=240,cy=240,orbitR=160,coreR=52;
  function getPos(angle,r){var rad=(angle-90)*Math.PI/180;return{x:cx+Math.cos(rad)*(r||orbitR),y:cy+Math.sin(rad)*(r||orbitR)}}
  function typeCol(t){return t==="trigger"?C.err:t==="detect"?C.warn:t==="respond"?C.info:t==="decide"?C.ok:C.acc}
  var active=new Set();for(var i=0;i<=step;i++){if(OB_TL[i]&&OB_TL[i].sector)active.add(OB_TL[i].sector)}
  function getStatus(id){var st="idle";for(var j=0;j<=step;j++){var ev=OB_TL[j];if(ev&&ev.sector===id){if(ev.type==="detect")st="alert";if(ev.type==="respond")st="responding"}}if(step>=OB_TL.length-1)st="resolved";return st}
  var conns=step<7?[]:step<9?OB_CONN.slice(0,2):OB_CONN;
  var decided=step>=OB_TL.length-1;var triggered=step>=0;
  var sigs=OB_SIGNALS[step]||{};var sigCount=Object.values(sigs).reduce(function(a,b){return a+b.length},0);

  return (<div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h2 style={{fontSize:24,fontWeight:700,color:C.h1,margin:0,...DM}}>Cascade Intelligence</h2><p style={{fontSize:13,color:C.sub,margin:"6px 0 0"}}>Cross-portfolio response simulation -- how Nexus coordinates 4 entities in 17 minutes</p></div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{display:"flex",alignItems:"center",gap:6,padding:"7px 16px",background:triggered?(decided?C.ok+"10":C.err+"10"):C.bgP+"60",borderRadius:12,border:"1px solid "+(triggered?(decided?C.ok+"25":C.err+"25"):C.brdLt+"40"),backdropFilter:"blur(8px)"}}><span style={{width:8,height:8,borderRadius:"50%",background:triggered?(decided?C.ok:C.err):C.acc,animation:triggered&&!decided?"livePulse 1s infinite":"none"}}/><span style={{fontSize:12,fontWeight:700,color:triggered?(decided?C.ok:C.err):C.sub}}>{decided?"Protocol Active":triggered?"Cascade In Progress":"Ready"}</span></div>
        <span style={{fontSize:13,fontWeight:700,color:C.acc,fontFamily:"Tahoma,Geneva,sans-serif"}}>{step>=0?OB_TL[step].label:"--"}</span>
      </div>
    </div>
    <GlassCard sx={{marginBottom:22,background:C.err+"05",border:"1px solid "+C.err+"15",padding:18}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div style={{fontSize:11,fontWeight:700,color:C.err,letterSpacing:1.5,marginBottom:6}}>SCENARIO: EXTREME HEAT CASCADE</div><div style={{fontSize:15,color:C.sub}}>52C forecast for 12 consecutive days. Four portfolio companies. One coordinated response.</div></div><div style={{display:"flex",gap:6}}>
        <button onClick={function(){stepS[1](-1);playS[1](false)}} style={{padding:"7px 16px",borderRadius:10,border:"1px solid "+C.brd+"60",background:C.bgC+"80",color:C.sub,fontSize:11,fontWeight:700,cursor:"pointer",letterSpacing:1,backdropFilter:"blur(8px)"}}>RESET</button>
        <button onClick={function(){if(step<0)stepS[1](0);playS[1](function(p){return!p})}} style={{padding:"7px 20px",borderRadius:10,border:"1px solid "+(playS[0]?C.err:C.acc)+"60",background:playS[0]?C.err+"08":C.acc+"08",color:playS[0]?C.err:C.acc,fontSize:11,fontWeight:700,cursor:"pointer",letterSpacing:1}}>{playS[0]?"PAUSE":"SIMULATE"}</button>
        <button onClick={function(){playS[1](false);stepS[1](function(p){return Math.min(p+1,OB_TL.length-1)})}} style={{padding:"7px 16px",borderRadius:10,border:"1px solid "+C.brd+"60",background:C.bgC+"80",color:C.sub,fontSize:11,fontWeight:700,cursor:"pointer",letterSpacing:1,backdropFilter:"blur(8px)"}}>STEP</button>
        <span style={{fontSize:12,color:C.sub,alignSelf:"center",fontFamily:"Tahoma,Geneva,sans-serif",fontWeight:700}}>{step+1}/{OB_TL.length}</span>
      </div></div>
    </GlassCard>
    <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:22,marginBottom:22}}>
      <GlassCard sx={{padding:0,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",minHeight:440}}>
        <svg viewBox="0 0 480 480" style={{width:"100%",maxWidth:460}}>
          <defs><radialGradient id="obFloor" cx="50%" cy="50%"><stop offset="0%" stopColor={C.bgP} stopOpacity="0.8"/><stop offset="55%" stopColor={C.accOff} stopOpacity="0.2"/><stop offset="100%" stopColor={C.bg} stopOpacity="0"/></radialGradient><filter id="obGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="obShadow"><feDropShadow dx="0" dy="3" stdDeviation="5" floodColor={C.h1} floodOpacity="0.1"/></filter></defs>
          <circle cx={cx} cy={cy} r={orbitR+32} fill="none" stroke={C.accOff} strokeWidth="22" opacity="0.7"/>
          <circle cx={cx} cy={cy} r={orbitR+44} fill="none" stroke={C.acc} strokeWidth="1" opacity="0.3" filter="url(#obGlow)"/>
          <circle cx={cx} cy={cy} r={orbitR+20} fill="none" stroke={C.acc} strokeWidth="0.8" opacity="0.2"/>
          {triggered&&!decided&&<line x1={cx} y1={cy} x2={cx+Math.cos(tickS[0]*0.025)*(orbitR+45)} y2={cy+Math.sin(tickS[0]*0.025)*(orbitR+45)} stroke={C.warn} strokeWidth="1" opacity="0.3" filter="url(#obGlow)"/>}
          <circle cx={cx} cy={cy} r={orbitR+16} fill="url(#obFloor)"/>
          {[0.35,0.55,0.75].map(function(f,i){return <circle key={i} cx={cx} cy={cy} r={orbitR*f} fill="none" stroke={C.accOff} strokeWidth="0.7" strokeDasharray="4 8" opacity="0.6"/>})}
          {conns.map(function(cn,i){var f=OB_SECTORS.find(function(s){return s.id===cn.from});var t=OB_SECTORS.find(function(s){return s.id===cn.to});if(!f||!t)return null;var p1=getPos(f.angle,orbitR*0.55);var p2=getPos(t.angle,orbitR*0.55);var mx=(p1.x+p2.x)/2+Math.sin(tickS[0]*0.02+i)*8;var my=(p1.y+p2.y)/2+Math.cos(tickS[0]*0.02+i)*8;return <g key={cn.label}><path d={"M"+p1.x+","+p1.y+" Q"+mx+","+my+" "+p2.x+","+p2.y} fill="none" stroke={C.acc} strokeWidth="1.3" opacity="0.6" filter="url(#obGlow)"/><circle r="2.5" fill={C.warn} opacity="0.9"><animateMotion dur={(2.5+i*0.5)+"s"} repeatCount="indefinite" path={"M"+p1.x+","+p1.y+" Q"+mx+","+my+" "+p2.x+","+p2.y}/></circle><text x={mx} y={my-8} textAnchor="middle" fontSize="6.5" fill={C.sub} opacity="0.85" fontFamily="monospace" fontWeight="700">{cn.label}</text></g>})}
          <circle cx={cx} cy={cy} r={coreR+4} fill={C.bgC} stroke={decided?C.ok:triggered?C.warn:C.acc} strokeWidth="2" filter="url(#obShadow)"/>
          <circle cx={cx} cy={cy} r={coreR+10} fill="none" stroke={decided?C.ok:triggered?C.warn:C.acc} strokeWidth="1" opacity="0.35" filter="url(#obGlow)"/>
          {!triggered&&<Fragment><text x={cx} y={cy-6} textAnchor="middle" fill={C.sub} fontSize="7" letterSpacing="3" fontFamily="monospace">THE CORE</text><text x={cx} y={cy+12} textAnchor="middle" fill={C.h1} fontSize="14" fontWeight="700" fontFamily="Georgia,serif">NEXUS</text></Fragment>}
          {triggered&&!decided&&<Fragment><text x={cx} y={cy-12} textAnchor="middle" fill={C.warn} fontSize="7" letterSpacing="2" fontFamily="monospace" fontWeight="700">CASCADE</text><text x={cx} y={cy+6} textAnchor="middle" fill={C.h1} fontSize="16" fontWeight="700" fontFamily="monospace">{OB_TL[step]?OB_TL[step].label:""}</text><text x={cx} y={cy+20} textAnchor="middle" fill={C.sub} fontSize="7" fontFamily="monospace" fontWeight="700">ACTIVE</text></Fragment>}
          {decided&&<Fragment><text x={cx} y={cy-10} textAnchor="middle" fill={C.ok} fontSize="7" letterSpacing="2" fontFamily="monospace" fontWeight="700">PROTOCOL</text><text x={cx} y={cy+6} textAnchor="middle" fill={C.h1} fontSize="14" fontWeight="700" fontFamily="Georgia,serif">ACTIVATED</text><text x={cx} y={cy+20} textAnchor="middle" fill={C.sub} fontSize="7" fontFamily="monospace" fontWeight="700">AED 85M</text></Fragment>}
          {OB_SECTORS.map(function(sec){var wp=getPos(sec.angle,orbitR+30);var np=getPos(sec.angle,orbitR*0.55);var st=getStatus(sec.id);var isA=active.has(sec.id);var stCol=st==="alert"?C.err:st==="responding"?C.warn:st==="resolved"?C.ok:sec.color;var ps=isA?1+Math.sin(tickS[0]*0.06)*0.1:1;return <g key={sec.id}>
            <circle cx={wp.x} cy={wp.y} r="4.5" fill={stCol} opacity={isA?0.9:0.6} filter="url(#obGlow)"/>
            <text x={wp.x} y={wp.y-10} textAnchor="middle" fill={isA?C.h1:C.sub} fontSize="7" fontFamily="monospace" fontWeight="700">{sec.n.toUpperCase()}</text>
            <line x1={wp.x} y1={wp.y} x2={np.x} y2={np.y} stroke={stCol} strokeWidth="0.7" opacity="0.4"/>
            {isA&&<circle cx={np.x} cy={np.y} r={22*ps+8} fill="none" stroke={stCol} strokeWidth="1" opacity={0.25/ps} filter="url(#obGlow)"/>}
            <circle cx={np.x} cy={np.y} r={22} fill={C.bgC} stroke={isA?stCol:C.accOff} strokeWidth={isA?2:1} filter="url(#obShadow)"/>
            <circle cx={np.x} cy={np.y} r={26} fill="none" stroke={isA?stCol:C.accOff} strokeWidth="2.5" strokeDasharray={Math.round(sec.health*100)+" "+Math.round((1-sec.health)*100)} strokeDashoffset="25" opacity={isA?0.8:0.4}/>
            <text x={np.x} y={np.y-2} textAnchor="middle" fill={C.h1} fontSize="8" fontFamily="monospace" fontWeight="700">{sec.n}</text>
            <text x={np.x} y={np.y+8} textAnchor="middle" fill={C.sub} fontSize="5.5" fontFamily="monospace" fontWeight="700">{sec.label}</text>
            {isA&&<g><rect x={np.x-18} y={np.y+18} width="36" height="13" rx="3" fill={C.bgC} stroke={stCol} strokeWidth="1"/><text x={np.x} y={np.y+27} textAnchor="middle" fill={stCol} fontSize="6" fontFamily="monospace" fontWeight="700">{st==="alert"?"ALERT":st==="responding"?"ACTING":"READY"}</text></g>}
          </g>})}
        </svg>
      </GlassCard>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <GlassCard sx={{padding:0,overflow:"hidden",flex:1}}>
          <div style={{padding:"14px 18px",borderBottom:"1px solid "+C.brdLt+"40",background:C.bgP+"40"}}><div style={{fontSize:11,fontWeight:700,color:C.acc,letterSpacing:1.5}}>SCENARIO TIMELINE</div></div>
          <div style={{maxHeight:280,overflowY:"auto"}}>{OB_TL.map(function(ev,idx){var isAct=idx<=step;var isCur=idx===step;var evCol=typeCol(ev.type);var sec=ev.sector?OB_SECTORS.find(function(s){return s.id===ev.sector}):null;return <div key={idx} onClick={function(){stepS[1](idx);playS[1](false)}} style={{padding:"10px 18px",cursor:"pointer",background:isCur?C.bgP+"60":"transparent",borderLeft:isCur?"3px solid "+evCol:"3px solid transparent",opacity:isAct?1:0.35,transition:"all 0.3s"}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}><span style={{fontSize:8,fontWeight:700,color:evCol,padding:"2px 8px",borderRadius:20,background:evCol+"10",border:"1px solid "+evCol+"25",fontFamily:"Tahoma,Geneva,sans-serif",letterSpacing:1}}>{ev.event}</span><span style={{fontSize:8,color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif",fontWeight:700}}>{ev.label}</span>{sec&&<span style={{fontSize:8,color:sec.color,fontFamily:"Tahoma,Geneva,sans-serif",fontWeight:700}}>{sec.n}</span>}</div>
            <div style={{fontSize:12,fontWeight:700,color:isAct?C.h1:C.sub,...DM}}>{ev.title}</div>
            {isCur&&<div style={{fontSize:11,color:C.sub,lineHeight:1.6,marginTop:4}}>{ev.detail}</div>}
          </div>})}</div>
        </GlassCard>
        <GlassCard sx={{padding:0,overflow:"hidden"}}>
          <div style={{padding:"12px 18px",borderBottom:"1px solid "+C.brdLt+"40",background:C.bgP+"40",display:"flex",justifyContent:"space-between"}}><div style={{fontSize:11,fontWeight:700,color:C.acc,letterSpacing:1.5}}>LIVE SIGNALS</div><span style={{fontSize:12,fontWeight:700,color:C.warn,fontFamily:"Tahoma,Geneva,sans-serif"}}>{sigCount}</span></div>
          <div style={{maxHeight:200,overflowY:"auto",padding:"10px 14px"}}>{sigCount===0&&<div style={{padding:14,textAlign:"center",fontSize:12,color:C.sub}}>Start simulation to see live data exchange</div>}
            {Object.keys(sigs).map(function(sectorId){var sec=OB_SECTORS.find(function(s){return s.id===sectorId});if(!sec)return null;return <div key={sectorId} style={{marginBottom:10}}><div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}><span style={{width:6,height:6,borderRadius:"50%",background:sec.color,animation:"livePulse 1.5s infinite",boxShadow:"0 0 8px "+sec.color+"60"}}/><span style={{fontSize:11,fontWeight:700,color:sec.color,fontFamily:"Tahoma,Geneva,sans-serif"}}>{sec.n}</span></div>{sigs[sectorId].map(function(sig,si){return <div key={si} style={{fontSize:12,color:C.h1,padding:"5px 10px",marginBottom:3,background:sec.color+"06",borderRadius:8,borderLeft:"2px solid "+sec.color,fontWeight:500}}>{sig}</div>})}</div>})}
          </div>
        </GlassCard>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
      {[{l:"WITH COORDINATION",v:"AED 85M",d:"Estimated cost",c:C.ok},{l:"WITHOUT COORDINATION",v:"AED 210M",d:"Estimated cost",c:C.err},{l:"VALUE PROTECTED",v:"AED 125M",d:"Savings captured",c:C.biG},{l:"TRIGGER TO DECISION",v:"17 min",d:"Response time",c:C.acc}].map(function(st){return <GlassCard key={st.l} sx={{padding:18,textAlign:"center",background:decided?st.c+"05":undefined,border:"1px solid "+(decided?st.c+"18":C.brd+"40")}}><div style={{fontSize:10,fontWeight:700,color:C.sub,letterSpacing:1,marginBottom:6}}>{st.l}</div><div style={{fontSize:28,fontWeight:700,color:decided?st.c:C.accOff,...DM,transition:"color 0.5s"}}>{st.v}</div><div style={{fontSize:11,color:C.sub}}>{st.d}</div></GlassCard>})}
    </div>
  </div>);
}

// ═══ ASK AI ═══
function AskAI(){
  var openS=useState(false);var msgsS=useState([]);var inpS=useState("");var modeS=useState("idle");var pulseS=useState(0);
  useEffect(function(){var t=setInterval(function(){pulseS[1](function(p){return(p+1)%360})},40);return function(){clearInterval(t)}},[]);
  function respond(q){var lo=q.toLowerCase();if(lo.indexOf("food")>=0||lo.indexOf("grain")>=0)return"FOOD SECURITY CASCADE\n\nReserves: 84 days. Breach in 6 days.\n4-entity response:\n- Louis Dreyfus: Australian wheat\n- Al Dahra: India contracts\n- Agthia: Flour buffer\n- LuLu: Retail monitoring\n\nAED 2.1B | 120-day supply\nCXO: Jamal Al Dhaheri (Silal)";if(lo.indexOf("etihad")>=0||lo.indexOf("hub")>=0)return"ETIHAD HUB DEFENSE\n\n3 LCCs same week. 4 routes below breakeven.\n\nCross-portfolio:\n- AD Airports: slots\n- Wio Bank: loyalty\n- TAQA: fuel hedge AED 800M\n\nRecovers AED 1.8B\nCXO: Antonoaldo Neves";if(lo.indexOf("decision")>=0||lo.indexOf("recommend")>=0)return"5 DECISIONS:\n\nURGENT:\n1. Food Security (94%)\n2. Hub Defense (88%)\n\nSTRATEGIC:\n3. AD Ports Phase 2 (94%)\n4. TAQA Renewables (92%)\n5. Steel Supply Lock (85%)";return"Portfolio: 4.1/5.0 | 10K+ feeds | 5 decisions\n\nAsk about food security, Etihad, TAQA, or decisions."}
  function send(){if(!inpS[0].trim())return;modeS[1]("typing");msgsS[1](function(p){return p.concat([{r:"u",t:inpS[0]}])});var ans=respond(inpS[0]);inpS[1]("");setTimeout(function(){msgsS[1](function(p){return p.concat([{r:"a",t:ans}])});modeS[1]("idle")},600)}
  function toggleMic(){if(modeS[0]==="listening"){modeS[1]("idle");inpS[1]("What are the pending decisions?")}else{modeS[1]("listening")}}
  var ph=pulseS[0];var r1=Math.sin(ph*Math.PI/180)*0.3+0.5;var r2=Math.sin((ph+90)*Math.PI/180)*0.3+0.5;var r3=Math.sin((ph+180)*Math.PI/180)*0.3+0.5;var r4=Math.sin((ph+270)*Math.PI/180)*0.3+0.5;var isL=modeS[0]==="listening";
  return (<Fragment>
    {!openS[0]&&<div style={{position:"fixed",bottom:28,right:28,zIndex:1000}}>
      <div style={{position:"absolute",inset:-14,borderRadius:"50%",border:"1.5px solid "+(isL?C.err:C.acc),opacity:r1*(isL?0.9:0.35),transform:"scale("+(1+r1*(isL?0.3:0.15))+")",pointerEvents:"none"}}/>
      <div style={{position:"absolute",inset:-26,borderRadius:"50%",border:"1px solid "+(isL?C.err:C.acc),opacity:r2*(isL?0.7:0.2),transform:"scale("+(1+r2*(isL?0.25:0.1))+")",pointerEvents:"none"}}/>
      <div style={{position:"absolute",inset:-38,borderRadius:"50%",border:"0.5px solid "+(isL?C.err:C.acc),opacity:r3*(isL?0.5:0.12),transform:"scale("+(1+r3*(isL?0.2:0.08))+")",pointerEvents:"none"}}/>
      <div style={{position:"absolute",inset:-50,borderRadius:"50%",border:"0.5px solid "+(isL?C.err:C.acc),opacity:r4*(isL?0.35:0.06),transform:"scale("+(1+r4*0.06)+")",pointerEvents:"none"}}/>
      <button onClick={function(){openS[1](true)}} style={{width:88,height:88,borderRadius:"50%",background:isL?"radial-gradient(circle at 35% 35%,"+C.err+",#5a2a2a)":"radial-gradient(circle at 35% 35%,"+C.acc+","+C.accDk+","+C.h1+")",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 40px rgba(131,112,83,0.35), inset 0 -4px 12px rgba(0,0,0,0.15)",gap:3}}><Sparkles size={28} color={C.inv} style={{filter:"drop-shadow(0 0 10px rgba(243,241,234,0.5))"}}/><span style={{fontSize:10,fontWeight:700,color:C.inv,letterSpacing:2}}>NEXUS</span></button>
      <button onClick={function(e){e.stopPropagation();toggleMic()}} style={{position:"absolute",bottom:-6,right:-6,width:34,height:34,borderRadius:"50%",background:isL?C.err:C.bgC,border:"2px solid "+(isL?C.err:C.brd),cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 12px "+C.sH}}>{isL?<MicOff size={14} color={C.inv}/>:<Mic size={14} color={C.acc}/>}</button>
      {isL&&<div style={{position:"absolute",top:-34,left:"50%",transform:"translateX(-50%)",background:C.err,color:C.inv,fontSize:10,fontWeight:700,padding:"5px 14px",borderRadius:12,whiteSpace:"nowrap",letterSpacing:1}}>LISTENING -- speak your question</div>}
    </div>}
    {openS[0]&&<div style={{position:"fixed",bottom:24,right:24,width:440,height:600,background:C.bgC+"F0",backdropFilter:"blur(32px) saturate(1.3)",borderRadius:24,border:"1px solid "+C.brd+"80",boxShadow:"0 20px 80px "+C.sH+", 0 0 1px "+C.acc+"30",zIndex:999,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <div style={{padding:"18px 22px",background:"linear-gradient(135deg,"+C.acc+","+C.h1+")",color:C.inv,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,0.1)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center"}}><Sparkles size={18}/></div>
          <div><div style={{fontSize:18,fontWeight:700,...DM}}>Nexus AI</div><div style={{fontSize:11,opacity:0.7,fontFamily:"Tahoma,Geneva,sans-serif"}}><LiveNum base={10247} variance={2} integer color="rgba(255,255,255,0.8)"/> feeds</div></div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={toggleMic} style={{width:36,height:36,borderRadius:"50%",background:isL?C.err+"40":"rgba(255,255,255,0.1)",border:isL?"2px solid rgba(255,255,255,0.5)":"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{isL?<MicOff size={16} color={C.inv}/>:<Mic size={16} color={C.inv}/>}</button>
          <button onClick={function(){openS[1](false)}} style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.1)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><X size={16} color={C.inv}/></button>
        </div>
      </div>
      {isL&&<div style={{padding:"8px 22px",background:C.err+"10",display:"flex",alignItems:"center",gap:8}}><span style={{width:8,height:8,borderRadius:"50%",background:C.err,animation:"livePulse 1s infinite"}}/><span style={{fontSize:13,fontWeight:600,color:C.err}}>Listening...</span></div>}
      <div style={{flex:1,overflowY:"auto",padding:18,display:"flex",flexDirection:"column",gap:12}}>
        {msgsS[0].length===0&&<div>
          <div style={{textAlign:"center",padding:"24px 0"}}>
            <div style={{width:64,height:64,borderRadius:"50%",background:"radial-gradient(circle at 35% 35%,"+C.acc+","+C.accDk+")",display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:12,boxShadow:"0 4px 20px "+C.acc+"40"}}><Sparkles size={28} color={C.inv}/></div>
            <div style={{fontSize:18,fontWeight:700,...DM,marginTop:8}}>How can I help?</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{["Food security cascade","Etihad hub defense","TAQA energy transition","Pending decisions"].map(function(p,i){return <button key={i} onClick={function(){inpS[1](p)}} style={{textAlign:"left",padding:"16px 18px",borderRadius:14,border:"1px solid "+C.brd+"60",background:C.bgP+"60",fontSize:13,cursor:"pointer",fontWeight:500,transition:"all 0.3s",backdropFilter:"blur(8px)"}}>{p}</button>})}</div>
        </div>}
        {msgsS[0].map(function(m,i){return <div key={i} style={{padding:"16px 20px",borderRadius:18,maxWidth:"88%",alignSelf:m.r==="u"?"flex-end":"flex-start",background:m.r==="u"?"linear-gradient(135deg,"+C.acc+","+C.accDk+")":C.bgP+"80",color:m.r==="u"?C.inv:C.ink,fontSize:13.5,lineHeight:1.8,whiteSpace:"pre-line",backdropFilter:"blur(8px)",boxShadow:"0 2px 12px "+C.sL}}>{m.t}</div>})}
        {modeS[0]==="typing"&&<div style={{padding:"16px 20px",borderRadius:18,background:C.bgP+"80",alignSelf:"flex-start",color:C.sub,backdropFilter:"blur(8px)"}}>
          <div style={{display:"flex",gap:4}}><span style={{width:6,height:6,borderRadius:"50%",background:C.acc,animation:"livePulse 1s infinite"}}/><span style={{width:6,height:6,borderRadius:"50%",background:C.acc,animation:"livePulse 1s infinite 0.2s"}}/><span style={{width:6,height:6,borderRadius:"50%",background:C.acc,animation:"livePulse 1s infinite 0.4s"}}/></div>
        </div>}
      </div>
      <div style={{padding:"16px 20px",borderTop:"1px solid "+C.brd+"40",display:"flex",gap:8,background:C.bg+"80",backdropFilter:"blur(16px)"}}><input value={inpS[0]} onChange={function(e){inpS[1](e.target.value)}} onKeyDown={function(e){if(e.key==="Enter")send()}} placeholder="Ask Nexus..." style={{flex:1,padding:"14px 20px",borderRadius:16,border:"1px solid "+C.brd+"60",background:C.bgC+"80",color:C.ink,fontSize:15,outline:"none",backdropFilter:"blur(8px)"}}/><button onClick={send} style={{width:50,height:50,borderRadius:16,background:"linear-gradient(135deg,"+C.acc+","+C.accDk+")",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px "+C.acc+"40"}}><Send size={16} color={C.inv}/></button></div>
    </div>}
  </Fragment>);
}

// ═══ MAIN ═══
var NAV=[{id:"brief",lb:"Daily Brief",Ic:LayoutDashboard},{id:"pulse",lb:"The Pulse",Ic:Activity},{id:"web",lb:"The Web",Ic:Network},{id:"world",lb:"The World",Ic:Globe2},{id:"horizon",lb:"The Horizon",Ic:Compass},{id:"orbit",lb:"The Orbit",Ic:Radio},{id:"command",lb:"The Command",Ic:Terminal}];
var TT={brief:"Daily Brief",pulse:"The Pulse",web:"The Web",world:"The World",horizon:"The Horizon",orbit:"The Orbit",command:"The Command"};

export default function App(){
  var pgS=useState("brief");var pg=pgS[0];var sbS=useState(true);var nowS=useState(new Date());
  var themeS=useState("light");var isDark=themeS[0]==="dark";
  C=isDark?CD:CL;
  useEffect(function(){var t=setInterval(function(){nowS[1](new Date())},30000);return function(){clearInterval(t)}},[]);
  var gst=new Date(nowS[0].getTime()+(4*60-nowS[0].getTimezoneOffset())*60000);var ts=gst.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:true});
  return (<div style={{display:"flex",height:"100vh",background:C.bg,fontFamily:"Tahoma,Geneva,sans-serif",color:C.ink,fontSize:15,transition:"background 0.5s, color 0.5s"}}>
    <style>{"*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:"+C.accOff+"60;border-radius:2px}::-webkit-scrollbar-track{background:transparent}input[type=range]{-webkit-appearance:none;height:4px;border-radius:2px;background:"+C.accOff+"40;outline:none}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:"+C.acc+";cursor:pointer;box-shadow:0 0 12px "+C.acc+"40}textarea{font-family:inherit}@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}@keyframes pulseGlow{0%,100%{box-shadow:0 0 8px "+C.acc+"15}50%{box-shadow:0 0 32px "+C.acc+"30}}@keyframes livePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.3;transform:scale(0.8)}}@keyframes floatSlow{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes glowBorder{0%,100%{border-color:"+C.acc+"20}50%{border-color:"+C.acc+"50}}@keyframes confFill{from{width:0}to{width:var(--conf-width)}}@keyframes fadeSlide{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes tickerScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes borderPulse{0%,100%{border-color:"+C.err+"20;box-shadow:0 0 0 "+C.err+"00}50%{border-color:"+C.err+"50;box-shadow:0 0 16px "+C.err+"12}}.glass-glow{animation:glowBorder 4s ease-in-out infinite}.critical-pulse{animation:borderPulse 2s ease-in-out infinite}.conf-bar{animation:confFill 1.2s ease-out forwards}.feed-new{animation:fadeSlide 0.5s ease-out}.carousel-scroll::-webkit-scrollbar{display:none}"}</style>
    {/* Sidebar */}
    <div style={{width:sbS[0]?260:64,background:C.sb+"F0",backdropFilter:"blur(24px) saturate(1.2)",borderRight:"1px solid "+C.brd+"60",display:"flex",flexDirection:"column",transition:"all 0.4s cubic-bezier(0.4,0,0.2,1)",overflow:"hidden",flexShrink:0}}>
      <div style={{padding:sbS[0]?"24px 24px 20px":"24px 14px 20px",borderBottom:"1px solid "+C.brd+"40",display:"flex",alignItems:"center",gap:14}}>
        <div style={{width:42,height:42,borderRadius:14,background:"linear-gradient(135deg,"+C.acc+","+C.accDk+")",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:"0 4px 16px "+C.acc+"30"}}><span style={{color:C.inv,fontWeight:800,fontSize:15,...DM}}>AB</span></div>
        {sbS[0]&&<div><div style={{fontSize:18,fontWeight:800,color:C.h1,letterSpacing:1}}>ALPHABETA</div><div style={{fontSize:10,color:C.sub,letterSpacing:3,fontWeight:700}}>NEXUS</div></div>}
      </div>
      <nav style={{flex:1,overflowY:"auto",padding:12}}>
        {NAV.map(function(item){var Ic=item.Ic;var isA=pg===item.id;return <button key={item.id} onClick={function(){pgS[1](item.id)}} style={{width:"100%",display:"flex",alignItems:"center",gap:14,padding:sbS[0]?"12px 18px":"12px 0",justifyContent:sbS[0]?"flex-start":"center",borderRadius:12,border:"none",cursor:"pointer",marginBottom:4,background:isA?"linear-gradient(135deg,"+C.acc+","+C.accDk+")":"transparent",color:isA?C.inv:C.ink,fontSize:15,fontWeight:isA?600:500,transition:"all 0.3s cubic-bezier(0.4,0,0.2,1)",boxShadow:isA?"0 4px 16px "+C.acc+"30":"none",letterSpacing:0.3}}><Ic size={18}/>{sbS[0]&&<span style={{flex:1,textAlign:"left"}}>{item.lb}</span>}</button>})}
      </nav>
      <button onClick={function(){sbS[1](!sbS[0])}} style={{padding:16,border:"none",background:"transparent",cursor:"pointer",color:C.sub,display:"flex",justifyContent:"center",borderTop:"1px solid "+C.brd+"40"}}>{sbS[0]?<ChevronLeft size={18}/>:<ChevronRight size={18}/>}</button>
    </div>
    {/* Main */}
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      {/* Top Bar */}
      <div style={{height:62,background:C.bgC+"E0",backdropFilter:"blur(24px) saturate(1.2)",borderBottom:"1px solid "+C.brd+"40",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 32px",flexShrink:0}}>
        <h1 style={{fontSize:20,fontWeight:700,color:C.h1,...DM,letterSpacing:"-0.01em"}}>{TT[pg]}</h1>
        <div style={{display:"flex",alignItems:"center",gap:16,fontSize:13}}>
          <MarketTicker label="Murban" base={77.85} prevClose={77.42} variance={0.08}/>
          <MarketTicker label="ADX" base={10248} prevClose={10195} variance={4}/>
          <div style={{position:"relative"}}><Bell size={16} color={C.sub}/><span style={{position:"absolute",top:-4,right:-4,width:15,height:15,borderRadius:"50%",background:C.err,color:C.inv,fontSize:8,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 8px "+C.err+"60"}}>5</span></div>
          <div style={{display:"flex",alignItems:"center",gap:5}}><Clock size={13} color={C.sub}/><span style={{color:C.sub,fontFamily:"Tahoma,Geneva,sans-serif"}}>{ts} GST</span></div>
          <button onClick={function(){themeS[1](isDark?"light":"dark")}} style={{width:34,height:34,borderRadius:10,border:"1px solid "+C.brd+"60",background:C.bgP+"60",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.3s",backdropFilter:"blur(8px)"}} title={isDark?"Light mode":"Dark mode"}>{isDark?<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>:<svg width="14" height="14" viewBox="0 0 24 24" fill={C.ink} stroke="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>}</button>
        </div>
      </div>
      {/* Data strip */}
      <div style={{background:C.bgP+"40",borderBottom:"1px solid "+C.brd+"30",paddingLeft:32}}><DataStrip/></div>
      {/* Content */}
      <div style={{flex:1,overflowY:"auto",padding:32}}>
        {pg==="brief"&&<PgBrief/>}
        {pg==="pulse"&&<PgPulse/>}
        {pg==="web"&&<PgWeb/>}
        {pg==="world"&&<PgWorld/>}
        {pg==="horizon"&&<PgHorizon/>}
        {pg==="orbit"&&<PgOrbit/>}
        {pg==="command"&&<PgCommand/>}
      </div>
    </div>
    <AskAI/>
  </div>);
}
