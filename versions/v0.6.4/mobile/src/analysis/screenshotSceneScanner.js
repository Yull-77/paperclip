"use strict";
const DEFAULT_MAX_SAMPLE_SIDE=512;
const TILE_SCALES=[16,32,64];
const COLOR_NAMES=["none","red","green","blue","cyan","magenta","yellow","other_chromatic"];
const MAX_STORED_COMPONENTS=1200;
function positiveInt(v){return Number.isInteger(v)&&v>0;}
function assertSceneRaster(input){
 if(!input||typeof input!=="object")throw new Error("A decoded RGBA raster is required.");
 if(!positiveInt(input.width)||!positiveInt(input.height))throw new Error("Raster dimensions must be positive integers.");
 if(!(input.pixels instanceof Uint8Array||input.pixels instanceof Uint8ClampedArray))throw new Error("Pixels must be an 8-bit RGBA typed array.");
 if(input.pixels.length!==input.width*input.height*4)throw new Error("RGBA pixel length does not match raster dimensions.");
}
function luminance(r,g,b){return 0.2126*r+0.7152*g+0.0722*b;}
function colorLabel(r,g,b){
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b);if(hi<48||hi-lo<28)return 0;
 if(r>=g*1.18&&r>=b*1.18)return 1;if(g>=r*1.16&&g>=b*1.08)return 2;
 if(b>=r*1.18&&b>=g*1.12)return 3;if(g>=r*1.12&&b>=r*1.12)return 4;
 if(r>=g*1.12&&b>=g*1.12)return 5;if(r>=b*1.12&&g>=b*1.12)return 6;return 7;
}
function sample(input,maxSide){
 const scale=Math.min(1,maxSide/Math.max(input.width,input.height));
 const w=Math.max(1,Math.round(input.width*scale)),h=Math.max(1,Math.round(input.height*scale)),n=w*h;
 const r=new Uint8Array(n),g=new Uint8Array(n),b=new Uint8Array(n),gray=new Uint8Array(n),labels=new Uint8Array(n);
 let sum=0,squares=0,colorCount=0;
 for(let y=0;y<h;y++){const sy=Math.min(input.height-1,Math.floor((y+.5)*input.height/h));
  for(let x=0;x<w;x++){const sx=Math.min(input.width-1,Math.floor((x+.5)*input.width/w)),o=(sy*input.width+sx)*4,i=y*w+x;
   r[i]=input.pixels[o];g[i]=input.pixels[o+1];b[i]=input.pixels[o+2];
   const l=Math.max(0,Math.min(255,Math.round(luminance(r[i],g[i],b[i]))));gray[i]=l;
   labels[i]=colorLabel(r[i],g[i],b[i]);if(labels[i])colorCount++;sum+=l;squares+=l*l;
  }
 }
 const mean=sum/n,sd=Math.sqrt(Math.max(0,squares/n-mean*mean));
 return{gridWidth:w,gridHeight:h,count:n,scale,red:r,green:g,blue:b,gray,colorLabels:labels,mean,standardDeviation:sd,chromaticDensity:colorCount/n};
}
function bounds(x0,y0,x1,y1,grid,sw,sh){
 const nx=x0/grid.gridWidth,ny=y0/grid.gridHeight,nr=x1/grid.gridWidth,nb=y1/grid.gridHeight;
 const sx=Math.max(0,Math.min(sw-1,Math.floor(nx*sw))),sy=Math.max(0,Math.min(sh-1,Math.floor(ny*sh)));
 const sr=Math.max(sx+1,Math.min(sw,Math.ceil(nr*sw))),sb=Math.max(sy+1,Math.min(sh,Math.ceil(nb*sh)));
 return{normalized:{x:nx,y:ny,width:(x1-x0)/grid.gridWidth,height:(y1-y0)/grid.gridHeight},
  sourcePixels:{x:sx,y:sy,width:sr-sx,height:sb-sy}};
}
function tileMaps(grid,sw,sh){
 return TILE_SCALES.map(size=>{
  const columns=Math.ceil(grid.gridWidth/size),rows=Math.ceil(grid.gridHeight/size),tiles=[];
  for(let ty=0;ty<rows;ty++)for(let tx=0;tx<columns;tx++){
   const x0=tx*size,y0=ty*size,x1=Math.min(grid.gridWidth,x0+size),y1=Math.min(grid.gridHeight,y0+size);
   let sum=0,sq=0,col=0,edges=0,cmp=0,count=0;
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const i=y*grid.gridWidth+x,v=grid.gray[i];sum+=v;sq+=v*v;count++;if(grid.colorLabels[i])col++;
    if(x+1<x1){cmp++;if(Math.abs(v-grid.gray[i+1])>=20)edges++;}
    if(y+1<y1){cmp++;if(Math.abs(v-grid.gray[i+grid.gridWidth])>=20)edges++;}
   }
   const mean=sum/count,sd=Math.sqrt(Math.max(0,sq/count-mean*mean)),edge=cmp?edges/cmp:0,chroma=col/count;
   const score=Math.min(1,sd/72)*.4+Math.min(1,edge/.35)*.4+Math.min(1,chroma/.25)*.2;
   tiles.push({id:"scale-"+size+"-"+tx+"-"+ty,x:tx,y:ty,tileSize:size,coordinates:bounds(x0,y0,x1,y1,grid,sw,sh),
    meanLuminance:+mean.toFixed(2),luminanceStdDev:+sd.toFixed(2),edgeDensity:+edge.toFixed(4),chromaticDensity:+chroma.toFixed(4),
    activityScore:+score.toFixed(4),active:sd>=9||edge>=.035||chroma>=.015});
  }
  return{tileSize:size,columns,rows,tileCount:tiles.length,tiles};
 });
}
function colorComponents(grid,sw,sh){
 const seen=new Uint8Array(grid.count),queue=new Int32Array(grid.count),out=[];
 const w=grid.gridWidth,steps=[-1,1,-w,w,-w-1,-w+1,w-1,w+1];let total=0,truncated=false;
 for(let start=0;start<grid.count;start++){
  const label=grid.colorLabels[start];if(!label||seen[start])continue;
  let head=0,tail=0,minX=w,minY=grid.gridHeight,maxX=-1,maxY=-1,sr=0,sg=0,sb=0;
  queue[tail++]=start;seen[start]=1;
  while(head<tail){
   const i=queue[head++],x=i%w,y=Math.floor(i/w);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
   sr+=grid.red[i];sg+=grid.green[i];sb+=grid.blue[i];
   for(const step of steps){const ni=i+step;if(ni<0||ni>=grid.count||seen[ni]||grid.colorLabels[ni]!==label)continue;
    const nx=ni%w,ny=Math.floor(ni/w);if(Math.abs(nx-x)>1||Math.abs(ny-y)>1)continue;seen[ni]=1;queue[tail++]=ni;}
  }
  if(tail<2)continue;total++;if(out.length>=MAX_STORED_COMPONENTS){truncated=true;continue;}
  const bw=maxX+1-minX,bh=maxY+1-minY,area=bw*bh,aspect=bw/Math.max(1,bh),fill=tail/Math.max(1,area);
  let hint="irregular_colored_fragment";
  if(aspect>=8&&bh<=8)hint="thin_horizontal_fragment";else if(aspect<=.125&&bw<=8)hint="thin_vertical_fragment";
  else if(fill>=.62&&area>=36)hint="compact_or_solid_colored_region";else if(area>=grid.count*.015)hint="broad_colored_region";
  out.push({id:"color-fragment-"+total,value:"unclassified_chromatic_component",classification:"unconfirmed_visual_candidate",shapeHint:hint,
   colorFamily:COLOR_NAMES[label],pixelCount:tail,fillRatio:+fill.toFixed(4),aspectRatio:+aspect.toFixed(3),
   meanColor:{red:Math.round(sr/tail),green:Math.round(sg/tail),blue:Math.round(sb/tail)},
   coordinates:bounds(minX,minY,maxX+1,maxY+1,grid,sw,sh),confidence:null,status:"candidate_only",
   source:"full_frame_sampled_rgba_color_segmentation",
   note:"Цветовой компонент; не распознан как свеча, индикатор, кнопка или иной конкретный объект."});
 }
 return{totalDetected:total,recordsTruncated:truncated,candidates:out.sort((a,b)=>b.pixelCount-a.pixelCount).slice(0,120)};
}
function lineCandidates(grid,sw,sh){
 const collect=horizontal=>{
  const axisLength=horizontal?grid.gridHeight:grid.gridWidth,crossLength=horizontal?grid.gridWidth:grid.gridHeight,active=[];
  for(let axis=1;axis<axisLength-1;axis++){
   let supported=0,total=0;
   for(let cross=0;cross<crossLength;cross++){
    const i=horizontal?axis*grid.gridWidth+cross:cross*grid.gridWidth+axis;
    const before=horizontal?i-grid.gridWidth:i-1,after=horizontal?i+grid.gridWidth:i+1;
    const gray=Math.abs(grid.gray[i]-(grid.gray[before]+grid.gray[after])/2);
    const rgb=(Math.abs(grid.red[i]-(grid.red[before]+grid.red[after])/2)+Math.abs(grid.green[i]-(grid.green[before]+grid.green[after])/2)+Math.abs(grid.blue[i]-(grid.blue[before]+grid.blue[after])/2))/3;
    const contrast=Math.max(gray,rgb);if(contrast>=18){supported++;total+=contrast;}
   }
   const ratio=supported/crossLength,mean=supported?total/supported:0;active.push({axis,active:ratio>=.48&&mean>=18,ratio,mean});
  }
  const lines=[];let run=[];
  const flush=()=>{if(!run.length)return;const ratio=run.reduce((s,v)=>s+v.ratio,0)/run.length,mean=run.reduce((s,v)=>s+v.mean,0)/run.length;
   const start=run[0].axis,end=run[run.length-1].axis+1,thickness=end-start;
   if(thickness<=16&&crossLength>=Math.max(12,Math.floor(crossLength*.12))){
    lines.push({id:"full-frame-"+(horizontal?"horizontal":"vertical")+"-"+lines.length,orientation:horizontal?"horizontal":"vertical",
     coordinates:horizontal?bounds(0,start,grid.gridWidth,end,grid,sw,sh):bounds(start,0,end,grid.gridHeight,grid,sw,sh),
     thicknessSamples:thickness,supportRatio:+ratio.toFixed(4),meanContrast:+mean.toFixed(2),
     classification:"unconfirmed_linear_visual_fragment",confidence:null,status:"candidate_only",source:"full_frame_cross_axis_pixel_contrast"});
   }run=[];};
  for(const item of active){if(item.active)run.push(item);else flush();}flush();
  return lines.sort((a,b)=>b.supportRatio-a.supportRatio||b.meanContrast-a.meanContrast).slice(0,20);
 };
 const horizontal=collect(true),vertical=collect(false);
 return{status:horizontal.length||vertical.length?"unconfirmed_line_candidates_found":"no_line_candidates_found",
  horizontalCount:horizontal.length,verticalCount:vertical.length,candidates:horizontal.concat(vertical),scope:"entire_analysis_frame",
  note:"Контрастные линейные фрагменты на всём изображении; их семантика не определена."};
}
function textLikeRegions(level,grid,sw,sh){
 const active=level.tiles.map(t=>t.edgeDensity>=.055&&t.luminanceStdDev>=8?1:0),seen=new Uint8Array(active.length),queue=new Int32Array(active.length),out=[];
 for(let start=0;start<active.length;start++){
  if(!active[start]||seen[start])continue;let head=0,tail=0,minX=level.columns,minY=level.rows,maxX=-1,maxY=-1,count=0,score=0;
  queue[tail++]=start;seen[start]=1;
  while(head<tail){const i=queue[head++],x=i%level.columns,y=Math.floor(i/level.columns);
   minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);count++;score+=level.tiles[i].activityScore;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=level.columns||ny>=level.rows)continue;
    const ni=ny*level.columns+nx;if(active[ni]&&!seen[ni]){seen[ni]=1;queue[tail++]=ni;}}
  }
  if(count<2)continue;const x0=minX*level.tileSize,y0=minY*level.tileSize,x1=Math.min(grid.gridWidth,(maxX+1)*level.tileSize),y1=Math.min(grid.gridHeight,(maxY+1)*level.tileSize);
  const width=x1-x0,height=y1-y0,aspect=width/Math.max(1,height),area=width*height/grid.count;if(aspect<1.15||aspect>18||area>.24)continue;
  out.push({id:"text-like-region-"+out.length,value:"possible_text_or_dense_detail_region",classification:"unconfirmed_visual_candidate",
   coordinates:bounds(x0,y0,x1,y1,grid,sw,sh),tileCount:count,activityScore:+(score/count).toFixed(4),
   confidence:null,status:"candidate_only",source:"multiscale_edge_density_grouping",
   note:"Текстоподобная/детализированная область; OCR не выполнялся, текст не прочитан."});
 }
 return out.sort((a,b)=>b.tileCount-a.tileCount).slice(0,40);
}
function spatialRelations(items){
 const selected=items.slice(0,60),out=[];
 for(let i=0;i<selected.length;i++)for(let j=i+1;j<selected.length;j++){
  const a=selected[i],b=selected[j],x=a.coordinates.normalized,y=b.coordinates.normalized;
  const left=Math.max(x.x,y.x),top=Math.max(x.y,y.y),right=Math.min(x.x+x.width,y.x+y.width),bottom=Math.min(x.y+x.height,y.y+y.height);
  const overlap=Math.max(0,right-left)*Math.max(0,bottom-top),small=Math.min(x.width*x.height,y.width*y.height);
  if(overlap>0&&small>0&&overlap/small>=.35)out.push({from:a.id,to:b.id,relation:"overlapping_or_contained_bounds",overlapOfSmaller:+(overlap/small).toFixed(3)});
  else{const dx=Math.max(0,x.x-(y.x+y.width),y.x-(x.x+x.width)),dy=Math.max(0,x.y-(y.y+y.height),y.y-(x.y+x.height)),d=Math.sqrt(dx*dx+dy*dy);
   if(d<=.025)out.push({from:a.id,to:b.id,relation:"spatially_near",normalizedGap:+d.toFixed(4)});}
  if(out.length>=160)return out;
 }return out;
}
function rowEdgeRuns(grid,threshold,minWidth,maxWidth){
 const runs=[],w=grid.gridWidth,h=grid.gridHeight;
 for(let y=1;y<h;y++){
  const segments=[];let start=-1;
  const flush=end=>{if(start>=0){segments.push({y,x0:start,x1:end,width:end-start});start=-1;}};
  for(let x=0;x<w;x++){const i=y*w+x,a=i-w,gd=Math.abs(grid.gray[i]-grid.gray[a]),cd=(Math.abs(grid.red[i]-grid.red[a])+Math.abs(grid.green[i]-grid.green[a])+Math.abs(grid.blue[i]-grid.blue[a]))/3;
   const edge=Math.max(gd,cd)>=threshold;if(edge&&start<0)start=x;if(!edge&&start>=0)flush(x);}
  flush(w);const merged=[];
  for(const segment of segments){const last=merged[merged.length-1];if(last&&segment.x0-last.x1<=2){last.x1=segment.x1;last.width=last.x1-last.x0;}else merged.push({...segment});}
  for(const run of merged)if(run.width>=minWidth&&run.width<=maxWidth)runs.push(run);
 }return runs;
}
function horizontalContrast(grid,x,y){
 if(x<=0||x>=grid.gridWidth-1||y<0||y>=grid.gridHeight)return 0;
 const i=y*grid.gridWidth+x,l=i-1,r=i+1,gd=Math.abs(grid.gray[i]-(grid.gray[l]+grid.gray[r])/2);
 const cd=(Math.abs(grid.red[i]-(grid.red[l]+grid.red[r])/2)+Math.abs(grid.green[i]-(grid.green[l]+grid.green[r])/2)+Math.abs(grid.blue[i]-(grid.blue[l]+grid.blue[r])/2))/3;return Math.max(gd,cd);
}
function detectWickExtension(grid,x0,x1,bodyY,direction,maxLength,threshold){
 const center=Math.floor((x0+x1-1)/2),step=direction==="upper"?-1:1,start=direction==="upper"?bodyY-1:bodyY;let length=0;
 for(let n=0;n<maxLength;n++){const y=start+step*n;if(y<1||y>=grid.gridHeight-1)break;if(horizontalContrast(grid,center,y)<threshold)break;length++;}return length;
}
function rectIoU(a,b){
 const l=Math.max(a.x0,b.x0),t=Math.max(a.y0,b.y0),r=Math.min(a.x1,b.x1),bt=Math.min(a.y1,b.y1);
 const intersection=Math.max(0,r-l)*Math.max(0,bt-t),union=(a.x1-a.x0)*(a.y1-a.y0)+(b.x1-b.x0)*(b.y1-b.y0)-intersection;
 return union>0?intersection/union:0;
}
function detectCandlestickGeometry(grid,sourceWidth,sourceHeight){
 const minWidth=2,maxWidth=Math.max(5,Math.min(24,Math.ceil(grid.gridWidth*.06))),maxHeight=Math.max(12,Math.min(80,Math.ceil(grid.gridHeight*.22)));
 const runs=rowEdgeRuns(grid,17,minWidth,maxWidth),byY=new Map(),raw=[];
 for(const run of runs){if(!byY.has(run.y))byY.set(run.y,[]);byY.get(run.y).push(run);}
 for(const top of runs)for(let height=3;height<=maxHeight;height++){
  const bottomY=top.y+height,bottomRuns=byY.get(bottomY);if(!bottomRuns)continue;
  let lo=0,hi=bottomRuns.length;while(lo<hi){const mid=(lo+hi)>>1;if(bottomRuns[mid].x1<top.x0-2)lo=mid+1;else hi=mid;}
  for(let k=lo;k<bottomRuns.length&&bottomRuns[k].x0<=top.x1+2;k++){
   const bottom=bottomRuns[k],overlap=Math.max(0,Math.min(top.x1,bottom.x1)-Math.max(top.x0,bottom.x0)),minRun=Math.min(top.width,bottom.width);
   const overlapRatio=minRun?overlap/minRun:0,widthRatio=Math.min(top.width,bottom.width)/Math.max(top.width,bottom.width);
   if(overlapRatio<.72||widthRatio<.68)continue;
   const x0=Math.round((top.x0+bottom.x0)/2),x1=Math.round((top.x1+bottom.x1)/2),bodyWidth=x1-x0;
   if(bodyWidth<minWidth||bodyWidth>maxWidth)continue;
   let left=0,right=0,samples=0;
   for(let y=top.y+1;y<bottomY;y++){samples++;if(horizontalContrast(grid,x0,y)>=15)left++;if(horizontalContrast(grid,x1-1,y)>=15)right++;}
   const leftRatio=samples?left/samples:0,rightRatio=samples?right/samples:0,sideSupport=(leftRatio+rightRatio)/2;if(sideSupport<.36)continue;
   let interiorN=0,interiorDiff=0,interiorR=0,interiorG=0,interiorB=0,bodyN=0,bodyR=0,bodyG=0,bodyB=0;
   for(let y=top.y;y<bottomY;y++)for(let x=x0;x<x1;x++){const i=y*grid.gridWidth+x;bodyN++;bodyR+=grid.red[i];bodyG+=grid.green[i];bodyB+=grid.blue[i];}
   for(let y=top.y+1;y<bottomY-1;y++)for(let x=x0+1;x<x1-1;x++){
    if(x<=0||x>=grid.gridWidth-1)continue;const i=y*grid.gridWidth+x,bg=(grid.gray[i-bodyWidth]+grid.gray[i+(x1-x)])/2;
    if(Math.abs(grid.gray[i]-bg)>=18)interiorDiff++;interiorN++;interiorR+=grid.red[i];interiorG+=grid.green[i];interiorB+=grid.blue[i];
   }
   const fill=interiorN?interiorDiff/interiorN:0,appearance=interiorN<2?"unresolved":fill>=.55?"filled":fill<=.22?"hollow_or_outline":"mixed_or_unresolved";
   const bodyColor=bodyN?{red:Math.round(bodyR/bodyN),green:Math.round(bodyG/bodyN),blue:Math.round(bodyB/bodyN)}:null;
   const interiorColor=interiorN?{red:Math.round(interiorR/interiorN),green:Math.round(interiorG/interiorN),blue:Math.round(interiorB/interiorN)}:null;
   const upper=detectWickExtension(grid,x0,x1,top.y,"upper",Math.min(80,top.y),14),lower=detectWickExtension(grid,x0,x1,bottomY,"lower",Math.min(80,grid.gridHeight-bottomY),14);
   const topY=top.y-upper,lowerY=Math.min(grid.gridHeight,bottomY+lower),centerX=Math.floor((x0+x1-1)/2);
   const full=bounds(x0,topY,x1,lowerY,grid,sourceWidth,sourceHeight),body=bounds(x0,top.y,x1,bottomY,grid,sourceWidth,sourceHeight);
   const upperBounds=upper?bounds(centerX,topY,centerX+1,top.y,grid,sourceWidth,sourceHeight):null,lowerBounds=lower?bounds(centerX,bottomY,centerX+1,lowerY,grid,sourceWidth,sourceHeight):null;
   const score=+(0.5*sideSupport+0.3*overlapRatio+0.2*widthRatio).toFixed(4);
   raw.push({bodyBox:{x0,x1,y0:top.y,y1:bottomY},candidate:{value:"possible_candlestick_geometry",classification:"unconfirmed_candlestick_candidate",
    status:"candidate_only",confidence:null,direction:null,directionStatus:"not_inferred_from_shape_or_color",bodyAppearance:appearance,bodyColor,interiorColor,
    coordinates:{full,body,upperWick:upperBounds,lowerWick:lowerBounds},
    geometryEvidence:{bodyWidthSamples:bodyWidth,bodyHeightSamples:height,upperWickSamples:upper,lowerWickSamples:lower,
     leftSideSupport:+leftRatio.toFixed(3),rightSideSupport:+rightRatio.toFixed(3),topBottomAlignment:+overlapRatio.toFixed(3),
     interiorFillRatio:+fill.toFixed(3),shapeScore:score,scoreMeaning:"geometric_evidence_not_probability"},
    source:"full_frame_horizontal_edges_vertical_sides_and_wick_continuity",
    note:"Свечной геометрический кандидат; требуется проверка на реальном размеченном изображении. Направление не выводится."}});
  }
 }
 raw.sort((a,b)=>b.candidate.geometryEvidence.shapeScore-a.candidate.geometryEvidence.shapeScore);
 const selected=[];for(const item of raw){if(selected.some(v=>rectIoU(v.bodyBox,item.bodyBox)>=.48))continue;selected.push(item);if(selected.length>=160)break;}
 selected.sort((a,b)=>a.bodyBox.x0-b.bodyBox.x0||a.bodyBox.y0-b.bodyBox.y0);
 const candidates=selected.map((item,index)=>{const c=item.candidate,body=c.coordinates.body.sourcePixels;return{
  id:"candle-geometry-candidate-"+String(index+1).padStart(3,"0"),objectType:c.value,classification:c.classification,status:c.status,
  confidence:c.confidence,direction:c.direction,directionStatus:c.directionStatus,bodyAppearance:c.bodyAppearance,bodyColor:c.bodyColor,interiorColor:c.interiorColor,
  coordinates:c.coordinates,geometry:{...c.geometryEvidence,centerXSourcePixels:body.x+body.width/2,centerYSourcePixels:body.y+body.height/2},
  source:c.source,note:c.note};});
 return{status:candidates.length?"unconfirmed_candlestick_candidates_found":"no_candlestick_candidates_found",count:candidates.length,candidates,
  method:"full_frame_rectangular_body_and_wick_geometry",searchScope:"entire_image",
  limits:["candidates_are_not_confirmed_candles","visual_direction_is_not_inferred","no_ohlc_or_price_values_are_claimed",
   "monochrome_and_hollow_body_support_is_geometry_based_and_requires_real_image_validation"],
  note:"Объекты найдены по геометрии всего изображения. Это кандидаты тел свечей и возможных теней, а не подтверждённая семантика."};
}

function scanScreenshotScene(input){
 assertSceneRaster(input);
 const sw=positiveInt(input.sourceWidth)?input.sourceWidth:input.width,sh=positiveInt(input.sourceHeight)?input.sourceHeight:input.height;
 const maxSide=positiveInt(input.maxSampleSide)?Math.min(input.maxSampleSide,DEFAULT_MAX_SAMPLE_SIDE):DEFAULT_MAX_SAMPLE_SIDE;
 const grid=sample(input,maxSide),maps=tileMaps(grid,sw,sh),colors=colorComponents(grid,sw,sh),lines=lineCandidates(grid,sw,sh);
 const textRegions=textLikeRegions(maps[0],grid,sw,sh),candles=detectCandlestickGeometry(grid,sw,sh),relations=spatialRelations(colors.candidates.slice(0,36).concat(lines.candidates.slice(0,12),textRegions.slice(0,12),candles.candidates.slice(0,24).map(c=>({id:c.id,coordinates:c.coordinates.body})))),flags=[];
 if(Math.min(sw,sh)<480)flags.push("low_source_resolution_review");
 if(grid.standardDeviation<8)flags.push("very_low_luminance_variation");
 if(grid.chromaticDensity<.002)flags.push("few_chromatic_pixels_in_sample");
 if(grid.count<4096)flags.push("small_analysis_sample");
 return{schemaVersion:"0.3.0",scanner:"Super Vision Scanner",scannerVersion:"0.2.0",processingMode:"full_frame_multiscale_visual_scan",
  source:{analysisWidth:input.width,analysisHeight:input.height,sourceWidth:sw,sourceHeight:sh,
   sampling:{method:"aspect_preserving_uniform_full_frame_center_sampling",gridWidth:grid.gridWidth,gridHeight:grid.gridHeight,sampledPixelCount:grid.count,
    scale:+grid.scale.toFixed(6),sampledFractionOfAnalysisRaster:+(grid.count/(input.width*input.height)).toFixed(4),fullFrameSpatialCoverage:true}},
  imageQuality:{status:flags.length?"review_flags_present":"visual_measurements_collected",flags,
   metrics:{meanLuminance:+grid.mean.toFixed(2),luminanceStandardDeviation:+grid.standardDeviation.toFixed(2),chromaticPixelDensity:+grid.chromaticDensity.toFixed(4)},
   confidence:null,note:"Измерения по всей площади выборки; это не оценка правильности распознавания объектов."},
  multiScaleMaps:maps,
  colorComponents:{status:colors.totalDetected?"unconfirmed_components_found":"no_chromatic_components_found",count:colors.totalDetected,
   returnedCount:colors.candidates.length,recordsTruncated:colors.recordsTruncated,candidates:colors.candidates},
  lineCandidates:lines,
  candleCandidates:candles,
  textLikeRegions:{status:textRegions.length?"unconfirmed_regions_found":"no_text_like_regions_found",count:textRegions.length,
   candidates:textRegions,ocrStatus:"not_implemented",recognizedText:null},
  spatialRelations:{status:"geometric_candidate_relations_only",count:relations.length,relations},
  semanticRecognition:{status:"partial_unconfirmed_geometry",chartRegion:null,candles:candles.candidates,candleBodies:null,candleWicks:null,
   priceScale:null,timeScale:null,indicatorIdentity:null,instrument:null,timeframe:null},
  ocr:{status:"not_implemented",recognizedText:null,textRegions:textRegions.map(x=>x.id)},
  tradingAnalysis:{status:"outside_scanner_scope",signals:null,direction:null,entryDecision:null}};
}
module.exports={scanScreenshotScene,assertSceneRaster,DEFAULT_MAX_SAMPLE_SIDE,TILE_SCALES};
