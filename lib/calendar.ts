const DAY = 86_400_000;

// A programme may span multiple occasions. Never derive the occasion from its launch day.
const milestones:Record<string,[string,...string[]]>={
  A01:['情人节&元宵节','02-20'], A02:['女神月','03-08'],
  A03:['五一','05-01'], A04:['520','05-20'],
  A05:['儿童节','06-01','06-16'], A06:['端午','06-09'],
  A07:['七夕','08-08'], A08:['中秋&国庆','09-15','10-01'],
  A09:['万圣','10-30'], A10:['圣诞&跨年','12-25','12-31'],
};
export function milestoneLabel(project:{code:string;name:string;start:string;end:string}) {
  const entry=milestones[project.code];
  if(!entry||entry[0]!==project.name)return '';
  return entry.slice(1).filter(d=>project.start<='2027-'+d&&'2027-'+d<=project.end)
    .map(d=>d.replace('-','.')).join(' / ');
}

export function monthWeeks<T extends {start:string;end:string}>(year:number,month:number,projects:readonly T[]) {
  const first=Date.UTC(year,month,1);
  const last=Date.UTC(year,month+1,1)-DAY;
  const weekday=(new Date(first).getUTCDay()+6)%7;
  const starts=projects.map(project=>({
    project,
    from:Date.parse(project.start+'T00:00:00Z'),
    to:Date.parse(project.end+'T00:00:00Z'),
  })).sort((a,b)=>a.from-b.from);
  const weeks=[];
  for(let week=first-weekday*DAY;week<=last;week+=7*DAY){
    const left=Math.max(week,first),right=Math.min(week+6*DAY,last);
    const days=Array.from({length:7},(_,i)=>{
      const day=week+i*DAY;
      return day>=first&&day<=last?new Date(day).getUTCDate():null;
    });
    const laneEnds:number[]=[];
    const segments=starts.filter(({from,to})=>from<=right&&to>=left).map(({project,from,to})=>{
      const start=Math.max(from,left);
      const end=Math.min(to,right);
      let lane=laneEnds.findIndex(occupiedUntil=>occupiedUntil<start);
      if(lane===-1)lane=laneEnds.length;
      laneEnds[lane]=end;
      return {project,lane,start:(start-week)/DAY+1,end:(end-week)/DAY+2,continuesFrom:from<start,continuesTo:to>end};
    });
    weeks.push({days,segments});
  }
  return weeks;
}
