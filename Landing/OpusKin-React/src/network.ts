// Orthographic projection of a spherical point cloud. No external graph service.
export function paint(canvas: HTMLCanvasElement) {
 const ctx = canvas.getContext('2d')
 if (!ctx) return
 const size = 660, scale = Math.min(3, window.devicePixelRatio || 1) * 1.1
 canvas.height = canvas.width = Math.round(size*scale)
 ctx.scale(scale,scale)
 ctx.translate(330,330)
 let seed = 1153
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function dot(x:number,y:number,r:number,a:number){
  ctx!.fillStyle='rgba(53,80,254,'+a+')'
  ctx!.beginPath();ctx!.arc(x,y,r,0,Math.PI*2);ctx!.fill()
 }
 const pts: number[][]=[]
 for(let i=0;i<3200;i++){
   const h=rand()*2-1, a=rand()*Math.PI*2
   const radius=258*(1-.65*rand()**3)
   const x=radius*Math.sqrt(1-h*h)*Math.cos(a),y=h*radius,z=Math.sin(a)*Math.sqrt(1-h*h)
   pts.push([x,y,z])
   dot(x,y,.38+rand()**3*1.35,.1+rand()*.45)
 }
 for(let i=0;i<460;i++){
  const [x,y,z]=pts[i]
  for(let j=i+1;j<460;j++){
   const [u,v,w]=pts[j]
   const len = Math.hypot(x-u,y-v,90*(z-w))
   if(len>84)continue
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v)
   ctx.strokeStyle='rgba(73,98,248,'+(.34*(1-len/85))+')'
   ctx.lineWidth=.85;ctx.stroke()
  }
  dot(x,y,rand()**4*2.7+.9,.18+rand()*.7)
 }
 for(let i=0;i<390;i++){
   const r=265+55*rand(),a=rand()*Math.PI*2
   dot(r*Math.cos(a),r*Math.sin(a),.3+rand(),.04+.28*(320-r)/55)
 }
 for(let i=0;i<8;i++){
   ctx.beginPath()
   ctx.ellipse(0,0,261+rand()*34,72+rand()*157,i*.56,0,Math.PI*2)
   ctx.strokeStyle=i%2?'#4668fc38':'#4668fc24';ctx.lineWidth=.94;ctx.stroke()
 }
}
