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
 const w=Math.min(input.width,maxSide),h=Math.min(input.height,maxSide),n=w*h;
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
 return{gridWidth:w,gridHeight:h,count:n,red:r,green:g,blue:b,gray,colorLabels:labels,mean,standardDeviation:sd,chromaticDensity:colorCount/n};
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
function scanScreenshotScene(input){
 assertSceneRaster(input);
 const sw=positiveInt(input.sourceWidth)?input.sourceWidth:input.width,sh=positiveInt(input.sourceHeight)?input.sourceHeight:input.height;
 const maxSide=positiveInt(input.maxSampleSide)?Math.min(input.maxSampleSide,DEFAULT_MAX_SAMPLE_SIDE):DEFAULT_MAX_SAMPLE_SIDE;
 const grid=sample(input,maxSide),maps=tileMaps(grid,sw,sh),colors=colorComponents(grid,sw,sh),lines=lineCandidates(grid,sw,sh);
 const textRegions=textLikeRegions(maps[0],grid,sw,sh),relations=spatialRelations(colors.candidates.slice(0,36).concat(lines.candidates.slice(0,12),textRegions.slice(0,12))),flags=[];
 if(Math.min(sw,sh)<480)flags.push("low_source_resolution_review");
 if(grid.standardDeviation<8)flags.push("very_low_luminance_variation");
 if(grid.chromaticDensity<.002)flags.push("few_chromatic_pixels_in_sample");
 if(grid.count<4096)flags.push("small_analysis_sample");
 return{schemaVersion:"0.2.0",scanner:"Super Vision Scanner",scannerVersion:"0.1.0",processingMode:"full_frame_multiscale_visual_scan",
  source:{analysisWidth:input.width,analysisHeight:input.height,sourceWidth:sw,sourceHeight:sh,
   sampling:{method:"uniform_full_frame_center_sampling",gridWidth:grid.gridWidth,gridHeight:grid.gridHeight,sampledPixelCount:grid.count,
    sampledFractionOfAnalysisRaster:+(grid.count/(input.width*input.height)).toFixed(4),fullFrameSpatialCoverage:true}},
  imageQuality:{status:flags.length?"review_flags_present":"visual_measurements_collected",flags,
   metrics:{meanLuminance:+grid.mean.toFixed(2),luminanceStandardDeviation:+grid.standardDeviation.toFixed(2),chromaticPixelDensity:+grid.chromaticDensity.toFixed(4)},
   confidence:null,note:"Измерения по всей площади выборки; это не оценка правильности распознавания объектов."},
  multiScaleMaps:maps,
  colorComponents:{status:colors.totalDetected?"unconfirmed_components_found":"no_chromatic_components_found",count:colors.totalDetected,
   returnedCount:colors.candidates.length,recordsTruncated:colors.recordsTruncated,candidates:colors.candidates},
  lineCandidates:lines,
  textLikeRegions:{status:textRegions.length?"unconfirmed_regions_found":"no_text_like_regions_found",count:textRegions.length,
   candidates:textRegions,ocrStatus:"not_implemented",recognizedText:null},
  spatialRelations:{status:"geometric_candidate_relations_only",count:relations.length,relations},
  semanticRecognition:{status:"not_implemented",chartRegion:null,candles:null,candleBodies:null,candleWicks:null,
   priceScale:null,timeScale:null,indicatorIdentity:null,instrument:null,timeframe:null},
  ocr:{status:"not_implemented",recognizedText:null,textRegions:textRegions.map(x=>x.id)},
  tradingAnalysis:{status:"outside_scanner_scope",signals:null,direction:null,entryDecision:null}};
}
module.exports={scanScreenshotScene,assertSceneRaster,DEFAULT_MAX_SAMPLE_SIDE,TILE_SCALES};
