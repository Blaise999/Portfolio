export const palettes={paper:['#f1ede2','#202c28','#b84b30'],forest:['#173e32','#f4efdc','#d8b476'],cobalt:['#e8ecf8','#172550','#2655e8'],rose:['#f2d5d0','#4c2430','#a9294f'],midnight:['#141a25','#f1ece0','#c7f86b']};
export const seedDesign={brand:'STUDIO / YOU',palette:'paper',font:'editorial',layout:'split',scale:1,sections:[
 {id:'hero',type:'Hero',title:'Make something worth looking at.',body:'We design websites, brands and the things that bring them to life.',button:'Explore our world',visible:true},
 {id:'about',type:'About',title:'Nice to meet you.',body:'We’re a small team who enjoy making things. Tell us what you’re working on, and we’ll figure out how we can help.',button:'Meet the studio',visible:true},
 {id:'services',type:'Services',title:'Here’s what we do.',body:'Brand identity,Digital experiences,Creative direction',button:'Find your direction',visible:true},
 {id:'gallery',type:'Gallery',title:'Some recent work.',body:'Architecture,Nature,Possibility',button:'View the collection',visible:true},
 {id:'contact',type:'Contact',title:'What have you got in mind?',body:'We’d love to hear about it. Send us a message and tell us a little about the project.',button:'Say hello',visible:true}
]};
export function drawWebsite(canvas,design,width,art,onlyId){
 const mobile=width<600,pad=mobile?26:70,inner=width-pad*2;
 const [bg,ink,accent]=palettes[design.palette]||palettes.paper;
 const family=design.font==='editorial'?'Georgia':design.font==='mono'?'Courier New':'Arial';
 const scratch=document.createElement('canvas'),c=scratch.getContext('2d');scratch.width=width;scratch.height=10000;
 c.fillStyle=bg;c.fillRect(0,0,width,10000);let y=0;const bounds=[];
 function text(value,x,top,max,size,color=ink,font=family){c.font=`${design.font==='bold'&&font===family?'bold ':''}${size}px ${font}`;c.fillStyle=color;c.textBaseline='top';let cursor=top;for(const para of String(value).split('\n')){let line='';for(const word of para.split(/\s+/)){const candidate=line?line+' '+word:word;if(c.measureText(candidate).width>max&&line){c.fillText(line,x,cursor);cursor+=size*1.22;line='';}if(c.measureText(word).width>max){for(const char of word){if(c.measureText(line+char).width>max){c.fillText(line,x,cursor);cursor+=size*1.22;line='';}line+=char;}}else line=line?line+' '+word:word;}if(line)c.fillText(line,x,cursor);cursor+=size*1.22;}return cursor;}
 function photo(x,top,w,h,crop=0){c.save();c.beginPath();c.rect(x,top,w,h);c.clip();if(art){const factor=Math.max(w/art.width,h/art.height)*(crop?1.3:1);c.drawImage(art,x+(w-art.width*factor)/2+crop,top+(h-art.height*factor)/2,art.width*factor,art.height*factor);}else{c.fillStyle=accent;c.fillRect(x,top,w,h);}c.restore();}
 function button(label,x,top){const size=mobile?12:14;c.font=`${size}px Arial`;const w=Math.min(inner,c.measureText(label).width+48);c.fillStyle=accent;c.fillRect(x,top,w,45);text(label,x+20,top+15,w-30,size,bg,'Arial');return top+45;}
 if(!onlyId){y=pad;text(design.brand,pad,y,inner*.65,mobile?15:20,ink,'Arial');if(!mobile)text('ABOUT     WORK     CONTACT',width-370,y,300,12,ink,'Arial');y+=55;c.strokeStyle=ink;c.beginPath();c.moveTo(pad,y);c.lineTo(width-pad,y);c.stroke();y+=35;}
 for(const s of design.sections.filter(s=>s.visible&&(!onlyId||s.id===onlyId))){const start=y;y+=mobile?30:55;const n=design.sections.indexOf(s)+1;y=text(`0${n} / ${s.type.toUpperCase()}`,pad,y,inner,11,accent,'Arial')+24;const heading=(mobile?38:66)*design.scale;
 if(s.id==='hero'){
 const split=!mobile&&design.layout==='split',copyWidth=split?inner*.49:inner;
 let bottom=text(s.title,pad,y,copyWidth,heading);bottom=text(s.body,pad,bottom+25,copyWidth,mobile?16:20,ink,'Arial');bottom=button(s.button,pad,bottom+26);
 if(split){const h=Math.max(420,bottom-y);photo(pad+inner*.55,y,inner*.45,h);y=Math.max(bottom,y+h);}else{y=bottom+30;photo(pad,y,inner,mobile?280:420);y+=mobile?280:420;}
 }else if(s.id==='services'||s.id==='gallery'){
 y=text(s.title,pad,y,inner,heading*.78)+30;const items=s.body.split(',').map(x=>x.trim()).filter(Boolean).slice(0,3);const gap=mobile?18:24,w=mobile?inner:(inner-gap*2)/3;let base=y,maxBottom=y;
 items.forEach((label,i)=>{const x=mobile?pad:pad+i*(w+gap),top=mobile?y:base;if(s.id==='gallery'){photo(x,top,w,mobile?200:230,(i-1)*35);maxBottom=text(label,x,top+(mobile?215:248),w,20)+20;}else{c.fillStyle=accent;c.fillRect(x,top,32,3);maxBottom=text(`0${i+1}`,x,top+22,w,14,accent,'Arial');maxBottom=text(label,x,maxBottom+20,w,mobile?26:30)+35;}if(mobile)y=maxBottom+gap;else y=Math.max(y,maxBottom);});y+=10;
 }else{y=text(s.title,pad,y,inner,heading*.85);y=text(s.body,pad,y+25,mobile?inner:inner*.78,mobile?16:21,ink,'Arial');y=button(s.button,pad,y+25);}
 y+=mobile?45:65;c.strokeStyle=accent;c.globalAlpha=.25;c.beginPath();c.moveTo(pad,y);c.lineTo(width-pad,y);c.stroke();c.globalAlpha=1;bounds.push({id:s.id,start,height:y-start});
 }
 y+=40;if(!onlyId)y=text(`${design.brand} / MADE IN BLAISE’S PLAYROOM`,pad,y,inner,10,ink,'Arial')+35;
 canvas.width=width;canvas.height=Math.ceil(y);const out=canvas.getContext('2d');out.drawImage(scratch,0,0,width,y,0,0,width,y);return bounds;
}
