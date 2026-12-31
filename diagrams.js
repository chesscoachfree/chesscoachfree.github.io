/* Draws the boards on the guide pages. data-fen is the starting position (standard if absent),
   data-moves the moves to step through. Needs chess.js. */
(function(){
"use strict";
const NAME={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
document.querySelectorAll('.diagram').forEach(el=>{
  const fen=el.dataset.fen,game=fen?new Chess(fen):new Chess();
  const frames=[{fen:game.fen(),last:[],label:'Starting position'}];
  let number=1,white=game.turn()==='w';
  for(const san of (el.dataset.moves||'').split(' ').filter(Boolean)){
    const m=game.move(san);
    if(!m){console.error('Illegal move '+san+' in '+el.dataset.moves);break}
    frames.push({fen:game.fen(),last:[m.from,m.to],label:'After '+number+(white?'. ':'... ')+m.san});
    if(!white)number++;
    white=!white;
  }
  const board=document.createElement('div');board.className='board';
  const bar=document.createElement('div');bar.className='steps';
  const back=document.createElement('button'),next=document.createElement('button'),label=document.createElement('span');
  back.textContent='◀';next.textContent='▶';back.setAttribute('aria-label','Previous move');next.setAttribute('aria-label','Next move');
  bar.append(back,next,label);el.append(board,bar);
  let at=frames.length-1;
  function draw(){
    const f=frames[at],g=new Chess(f.fen);board.innerHTML='';
    for(let r=8;r>=1;r--)for(let c=0;c<8;c++){
      const sq='abcdefgh'[c]+r,p=g.get(sq),d=document.createElement('div');
      if((c+r)%2)d.className='d';
      if(f.last.includes(sq))d.classList.add('last');
      if(p){const i=document.createElement('i');i.className=p.color+' fa-solid fa-chess-'+NAME[p.type];i.title=(p.color==='w'?'White ':'Black ')+NAME[p.type]+' on '+sq;d.appendChild(i)}
      board.appendChild(d);
    }
    label.textContent=f.label;back.disabled=at===0;next.disabled=at===frames.length-1;
  }
  back.onclick=()=>{at--;draw()};next.onclick=()=>{at++;draw()};
  draw();
});
})();
