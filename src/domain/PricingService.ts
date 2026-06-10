export class PricingService{
 calculate(items:string[]):number{
  const normalized=items.map(i=>i.trim()).filter(Boolean);
  const bttf=normalized.filter(i=>i.startsWith('Back to the Future'));
  const others=normalized.filter(i=>!i.startsWith('Back to the Future'));
  const distinctMovies=new Set(bttf).size;
  const discount=distinctMovies>=3?0.2:distinctMovies===2?0.1:0;
  return bttf.length*15*(1-discount)+others.length*20;
 }
}