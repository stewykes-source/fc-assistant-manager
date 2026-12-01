export type Player = {
  id: string; name: string; age: number; position: string[]; club: string;
  overall: number; potential: number; value: number; wage: number;
  pace: number; shooting: number; passing: number; dribbling: number;
  defending: number; physical: number; nationality: string;
  preferredFoot: string; weakFoot: number; skillMoves: number; playstyles: string;
  shortlisted: boolean;
};

export type TacticalPreset = {
  name: string; formation: string; mentality: string; width: number; depth: number;
  buildUp: string; chanceCreation: string; description: string;
};

export const presets: TacticalPreset[] = [
  { name:"Possession", formation:"4-3-3", mentality:"Balanced", width:52, depth:58, buildUp:"Short Passing", chanceCreation:"Possession", description:"Control the ball, create passing angles and patiently move opponents." },
  { name:"Tiki-Taka", formation:"4-3-3", mentality:"Attacking", width:44, depth:68, buildUp:"Short Passing", chanceCreation:"Possession", description:"Compact combinations, close support and positional rotations." },
  { name:"Gegenpressing", formation:"4-2-3-1", mentality:"Attacking", width:58, depth:78, buildUp:"Balanced", chanceCreation:"Forward Runs", description:"Hunt the ball immediately after losing it and attack quickly." },
  { name:"High Press", formation:"4-4-2", mentality:"Attacking", width:62, depth:82, buildUp:"Balanced", chanceCreation:"Forward Runs", description:"Aggressive pressure, compact lines and forced turnovers." },
  { name:"Counter Attack", formation:"4-2-3-1", mentality:"Balanced", width:48, depth:38, buildUp:"Counter", chanceCreation:"Forward Runs", description:"Absorb pressure, win the ball and break into space." },
  { name:"Vertical Tiki-Taka", formation:"4-2-3-1", mentality:"Attacking", width:50, depth:66, buildUp:"Short Passing", chanceCreation:"Forward Runs", description:"Quick vertical combinations with runners beyond the ball." },
  { name:"Wing Play", formation:"4-3-3", mentality:"Attacking", width:82, depth:56, buildUp:"Balanced", chanceCreation:"Wide", description:"Stretch the pitch and create overloads and crossing opportunities." },
  { name:"Direct Football", formation:"4-4-2", mentality:"Balanced", width:60, depth:48, buildUp:"Long Ball", chanceCreation:"Forward Runs", description:"Progress quickly, compete for second balls and attack the box." },
  { name:"Balanced", formation:"4-2-3-1", mentality:"Balanced", width:50, depth:50, buildUp:"Balanced", chanceCreation:"Balanced", description:"A flexible baseline with no extreme tactical commitments." },
  { name:"Low Block", formation:"5-4-1", mentality:"Defensive", width:42, depth:24, buildUp:"Counter", chanceCreation:"Forward Runs", description:"Protect central spaces, stay compact and counter selectively." },
  { name:"Wide Counter", formation:"5-2-3", mentality:"Balanced", width:78, depth:34, buildUp:"Counter", chanceCreation:"Wide", description:"Defend in numbers, then release wide forwards into space." }
];

export const demoPlayers: Player[] = [
  {id:"demo-1",name:"Alex Morganfield",age:21,position:["ST","LW"],club:"Northbridge FC",overall:78,potential:87,value:24500000,wage:42000,pace:86,shooting:79,passing:68,dribbling:80,defending:34,physical:72,nationality:"England",preferredFoot:"Right",weakFoot:4,skillMoves:4,playstyles:"Quick Step, Finesse Shot",shortlisted:true},
  {id:"demo-2",name:"Mateo Silva",age:24,position:["CM","CAM"],club:"Racing Port",overall:82,potential:85,value:38500000,wage:65000,pace:74,shooting:76,passing:86,dribbling:84,defending:66,physical:70,nationality:"Portugal",preferredFoot:"Right",weakFoot:5,skillMoves:4,playstyles:"Incisive Pass, Technical",shortlisted:false},
  {id:"demo-3",name:"Noah Williams",age:19,position:["CB"],club:"Westmoor Athletic",overall:73,potential:88,value:12500000,wage:18000,pace:76,shooting:38,passing:65,dribbling:62,defending:75,physical:80,nationality:"Wales",preferredFoot:"Left",weakFoot:3,skillMoves:2,playstyles:"Anticipate, Aerial",shortlisted:true},
  {id:"demo-4",name:"Luca Moretti",age:26,position:["RW","RM"],club:"Calcio Verde",overall:84,potential:85,value:52000000,wage:92000,pace:91,shooting:82,passing:78,dribbling:88,defending:38,physical:66,nationality:"Italy",preferredFoot:"Left",weakFoot:4,skillMoves:5,playstyles:"Rapid, Technical, Flair",shortlisted:false},
  {id:"demo-5",name:"Ethan Clarke",age:23,position:["CDM","CM"],club:"Northbridge FC",overall:80,potential:84,value:31000000,wage:58000,pace:70,shooting:62,passing:79,dribbling:73,defending:81,physical:83,nationality:"England",preferredFoot:"Right",weakFoot:4,skillMoves:3,playstyles:"Intercept, Bruiser",shortlisted:false},
  {id:"demo-6",name:"Samuel Okoye",age:20,position:["GK"],club:"Lakeside United",overall:75,potential:86,value:9800000,wage:15000,pace:45,shooting:20,passing:58,dribbling:44,defending:24,physical:70,nationality:"Nigeria",preferredFoot:"Right",weakFoot:3,skillMoves:1,playstyles:"Far Reach, Footwork",shortlisted:true},
  {id:"demo-7",name:"Theo Martin",age:18,position:["LB","LWB"],club:"Harbour Town",overall:69,potential:85,value:5200000,wage:8000,pace:83,shooting:48,passing:64,dribbling:70,defending:66,physical:67,nationality:"France",preferredFoot:"Left",weakFoot:3,skillMoves:3,playstyles:"Quick Step",shortlisted:false},
  {id:"demo-8",name:"Daniel Petrov",age:27,position:["CB","RB"],club:"Ironvale",overall:81,potential:81,value:28000000,wage:72000,pace:74,shooting:42,passing:70,dribbling:67,defending:84,physical:85,nationality:"Bulgaria",preferredFoot:"Right",weakFoot:3,skillMoves:2,playstyles:"Block, Aerial",shortlisted:false},
  {id:"demo-9",name:"Oliver Reed",age:22,position:["CAM","CM"],club:"Northbridge FC",overall:77,potential:86,value:21000000,wage:39000,pace:78,shooting:73,passing:81,dribbling:82,defending:48,physical:61,nationality:"Scotland",preferredFoot:"Right",weakFoot:4,skillMoves:4,playstyles:"First Touch, Incisive Pass",shortlisted:false},
  {id:"demo-10",name:"Kai Bennett",age:20,position:["ST"],club:"Redcastle",overall:74,potential:89,value:15500000,wage:24000,pace:88,shooting:77,passing:58,dribbling:76,defending:29,physical:74,nationality:"England",preferredFoot:"Right",weakFoot:4,skillMoves:3,playstyles:"Rapid, Power Header",shortlisted:false}
];

const roleWeights: Record<string, Record<string, number>> = {
  ST:{pace:.18,shooting:.42,passing:.08,dribbling:.18,defending:.02,physical:.12},
  LW:{pace:.24,shooting:.2,passing:.12,dribbling:.34,defending:.02,physical:.08},
  RW:{pace:.24,shooting:.2,passing:.12,dribbling:.34,defending:.02,physical:.08},
  CAM:{pace:.1,shooting:.16,passing:.3,dribbling:.34,defending:.03,physical:.03},
  CM:{pace:.1,shooting:.08,passing:.3,dribbling:.16,defending:.2,physical:.12},
  CDM:{pace:.06,shooting:.03,passing:.18,dribbling:.08,defending:.38,physical:.25},
  CB:{pace:.08,shooting:.01,passing:.1,dribbling:.04,defending:.42,physical:.33},
  LB:{pace:.2,shooting:.04,passing:.16,dribbling:.15,defending:.27,physical:.16},
  RB:{pace:.2,shooting:.04,passing:.16,dribbling:.15,defending:.27,physical:.16},
  GK:{pace:.02,shooting:.01,passing:.1,dribbling:.04,defending:.48,physical:.33}
};

export function roleScore(player: Player, role: string): number {
  const weights = roleWeights[role] ?? roleWeights[player.position[0]] ?? roleWeights.CM;
  const base = Object.entries(weights).reduce((sum,[key,weight]) => sum + player[key as keyof Player] as number * weight, 0);
  const positional = player.position.includes(role) ? 7 : player.position.some(p => (role==="LW"||role==="RW") && (p==="LM"||p==="RM")) ? 2 : -5;
  const growth = Math.max(0, Math.min(6, (player.potential-player.overall)*.35));
  return Math.max(0, Math.min(100, Math.round(base + positional + growth)));
}

export function money(value:number): string {
  if (value >= 1_000_000) return "€" + (value/1_000_000).toFixed(1) + "m";
  if (value >= 1_000) return "€" + Math.round(value/1_000) + "k";
  return "€" + value;
}

export function parseCsv(text:string): Player[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) throw new Error("CSV needs a header and at least one player row.");
  const headers = lines[0].split(",").map(x=>x.trim().toLowerCase());
  const required = ["name","age","position","club","overall","potential","value","wage","pace","shooting","passing","dribbling","defending","physical"];
  const missing = required.filter(x=>!headers.includes(x));
  if (missing.length) throw new Error("Missing CSV columns: " + missing.join(", "));
  const read = (cells:string[], key:string) => cells[headers.indexOf(key)] ?? "";
  return lines.slice(1).filter(Boolean).map((line,index)=>{
    const cells = line.split(",").map(x=>x.trim());
    const number = (key:string) => Number(read(cells,key)) || 0;
    const name = read(cells,"name");
    if (!name) throw new Error("Player row " + (index+2) + " has no name.");
    return {
      id: crypto.randomUUID(), name, age:number("age"), position:read(cells,"position").split("|").map(x=>x.trim()).filter(Boolean),
      club:read(cells,"club"), overall:number("overall"), potential:number("potential"), value:number("value"), wage:number("wage"),
      pace:number("pace"), shooting:number("shooting"), passing:number("passing"), dribbling:number("dribbling"), defending:number("defending"), physical:number("physical"),
      nationality:read(cells,"nationality"), preferredFoot:read(cells,"preferredfoot") || "Right",
      weakFoot:number("weakfoot"), skillMoves:number("skillmoves"), playstyles:read(cells,"playstyles"), shortlisted:false
    } as Player;
  });
}

export function toCsv(players:Player[]): string {
  const fields = ["name","age","position","club","overall","potential","value","wage","pace","shooting","passing","dribbling","defending","physical","nationality","preferredFoot","weakFoot","skillMoves","playstyles"];
  const quote = (v:unknown) => '"' + String(v ?? "").replace(/"/g,'""') + '"';
  return [fields.join(","), ...players.map(p=>fields.map(k=>quote(k==="position" ? p.position.join("|") : p[k as keyof Player])).join(","))].join("\n");
}