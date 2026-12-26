const test=require("node:test");
const assert=require("node:assert/strict");
const {analyzeScreenshotRaster}=require("./screenshotVisionCore");
function raster(w,h,fn){const p=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=fn(x,y),o=(y*w+x)*4;p[o]=c[0];p[o+1]=c[1];p[o+2]=c[2];p[o+3]=255;}return p;}
test("rejects invalid raster dimensions, types and buffer lengths",()=>{
 assert.throws(()=>analyzeScreenshotRaster({pixels:new Uint8Array(4),width:0,height:1}),/positive integers/);
 assert.throws(()=>analyzeScreenshotRaster({pixels:[0,0,0,255],width:1,height:1}),/8-bit RGBA/);
 assert.throws(()=>analyzeScreenshotRaster({pixels:new Uint8Array(8),width:1,height:1}),/does not match/);
});
test("collects deterministic metrics from a flat raster",()=>{
 const r=analyzeScreenshotRaster({pixels:raster(64,48,()=>[32,32,32]),width:64,height:48});
 assert.equal(r.imageQuality.metrics.averageLuminance.value,32);
 assert.equal(r.imageQuality.metrics.contrastP90P10.value,0);
 assert.equal(r.imageQuality.metrics.edgeDensity.value,0);
 assert.deepEqual(r.imageQuality.flags,["low_pixel_contrast","low_visible_edge_activity"]);
});
test("measures contrast without claiming readability",()=>{
 const r=analyzeScreenshotRaster({pixels:raster(120,64,x=>x<60?[0,0,0]:[255,255,255]),width:120,height:64});
 assert.equal(r.imageQuality.metrics.contrastP90P10.value,255);
 assert.ok(r.imageQuality.metrics.edgeDensity.value>0);
 assert.match(r.imageQuality.note,/не оценка читаемости/);
});
test("finds unconfirmed detail region and maps to source coordinates",()=>{
 const r=analyzeScreenshotRaster({pixels:raster(256,256,(x,y)=>{
   if(x>=64&&x<192&&y>=64&&y<192){const v=(x+y)%2?230:15;return[v,v,v];}
   return[8,8,8];
 }),width:256,height:256,sourceWidth:1024,sourceHeight:1024});
 const region=r.regionCandidates.regions[0];
 assert.equal(r.regionCandidates.status,"candidate_regions_found");
 assert.ok(region);
 assert.equal(region.status,"candidate_only");
 assert.equal(region.value,"unclassified_visual_detail_region");
 assert.equal(region.confidence,null);
 assert.ok(region.coordinates.sourcePixels.x>=200&&region.coordinates.sourcePixels.x<=300);
 assert.ok(region.coordinates.sourcePixels.width>=400);
});
test("never labels pixel candidates as chart/candles/OHLC or trade direction",()=>{
 const r=analyzeScreenshotRaster({pixels:raster(256,160,(x,y)=>(x%16<2||y%18<2)?[240,240,240]:[12,12,12]),width:256,height:160});
 assert.equal(r.recognition.status,"not_implemented");
 assert.equal(r.recognition.chartRegion,"not_confirmed");
 assert.equal(r.recognition.candles,null);
 assert.equal(r.recognition.ohlc,null);
 assert.equal(r.tradeSignals.status,"disabled");
 assert.equal(r.tradeSignals.buy,null);
 assert.equal(r.tradeSignals.sell,null);
 for(const region of r.regionCandidates.regions){
   assert.equal(region.classification,"unconfirmed_candidate");
   assert.equal(region.status,"candidate_only");
   assert.equal(region.confidence,null);
 }
});
test("maps resized analysis coordinates back to the original image frame",()=>{
 const r=analyzeScreenshotRaster({pixels:raster(200,100,(x,y)=>{
  if(x>=50&&x<150&&y>=20&&y<80){const v=(x+y)%2?0:255;return[v,v,v];}
  return[5,5,5];
 }),width:200,height:100,sourceWidth:1200,sourceHeight:600});
 const b=r.regionCandidates.regions[0].coordinates.sourcePixels;
 assert.ok(b.x <= 600 && b.x + b.width >= 300);
 assert.ok(b.y <= 300 && b.y + b.height >= 120);
 assert.ok(b.width > 0 && b.height > 0);
});
test("proposes chart-region geometry without confirming recognition",()=>{
 const pixels=raster(256,256,(x,y)=>{
  if(x>=32&&x<224&&y>=24&&y<232){const g=(x%24<2)||(y%24<2),c=(x%29>=7&&x%29<=10&&y%37<18),v=g||c?235:42;return[v,v,v];}
  return[8,8,8];
 });
 const r=analyzeScreenshotRaster({pixels,width:256,height:256,sourceWidth:1024,sourceHeight:1024}), candidate=r.chartRegionCandidates.regions[0];
 assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
 assert.ok(candidate); assert.equal(candidate.value,"possible_chart_plot_area");
 assert.equal(candidate.classification,"unconfirmed_candidate"); assert.equal(candidate.status,"candidate_only");
 assert.equal(candidate.confidence,null); assert.ok(candidate.geometricScore>0&&candidate.geometricScore<=1);
 assert.ok(candidate.coordinates.sourcePixels.x>=0);
 assert.ok(candidate.coordinates.sourcePixels.x+candidate.coordinates.sourcePixels.width<=1024);
 assert.ok(candidate.coordinates.sourcePixels.y+candidate.coordinates.sourcePixels.height<=1024);
 assert.equal(r.recognition.chartRegion,"not_confirmed"); assert.equal(r.tradeSignals.status,"disabled");
});

test("proposes thin horizontal and vertical contrast lines without classifying them",()=>{
 const pixels=raster(256,256,(x,y)=>{
  if(x>=32&&x<224&&y>=24&&y<232){
   const gridLine=(x%24<2)||(y%24<2);
   const v=gridLine?238:42;
   return[v,v,v];
  }
  return[8,8,8];
 });
 const r=analyzeScreenshotRaster({pixels,width:256,height:256,sourceWidth:1024,sourceHeight:1024});
 const lines=r.lineCandidates;
 assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
 assert.equal(lines.status,"line_candidates_found");
 assert.ok(lines.horizontalCount>0,"expected horizontal line candidates");
 assert.ok(lines.verticalCount>0,"expected vertical line candidates");
 assert.ok(lines.lines.some(line=>line.thicknessSamples===2),"expected thin two-sample lines after response-band trimming");
 for(const line of lines.lines){
  assert.ok(["horizontal","vertical"].includes(line.orientation));
  assert.equal(line.classification,"unconfirmed_visual_line_candidate");
  assert.equal(line.status,"candidate_only");
  assert.equal(line.confidence,null);
  assert.equal(line.source,"local_adjacent_pixel_contrast");
  const b=line.coordinates.sourcePixels;
  assert.ok(b.x>=0&&b.y>=0&&b.x+b.width<=1024&&b.y+b.height<=1024);
  assert.ok(line.supportRatio>=0.58&&line.supportRatio<=1);
  assert.ok(line.thicknessSamples>=1&&line.thicknessSamples<=3);
  assert.ok(line.responseBandSamples>=line.thicknessSamples);
 }
 assert.equal(r.recognition.gridLines,null);
 assert.equal(r.recognition.candleWicks,null);
 assert.equal(r.recognition.candles,null);
 assert.equal(r.tradeSignals.status,"disabled");
});

test("does not propose a full-frame textured image as a chart region",()=>{
 const pixels=raster(240,160,(x,y)=>((x%7<2)||(y%9<2))?[240,240,240]:[10,10,10]);
 const r=analyzeScreenshotRaster({pixels,width:240,height:160});
 assert.equal(r.chartRegionCandidates.status,"no_candidate_found"); assert.deepEqual(r.chartRegionCandidates.regions,[]);
 assert.equal(r.lineCandidates.status,"unavailable_no_chart_region_candidate"); assert.deepEqual(r.lineCandidates.lines,[]);
 assert.equal(r.candleShapeCandidates.status,"unavailable_no_chart_region_candidate"); assert.equal(r.candleShapeCandidates.count,0);
 assert.equal(r.recognition.status,"not_implemented"); assert.equal(r.recognition.chartRegion,"not_confirmed");
 assert.equal(r.tradeSignals.status,"disabled");
});

test("preserves aspect ratio when fitting tall and wide images inside the 512-side grid",()=>{
 for(const [width,height,expectedWidth,expectedHeight] of [[473,1024,237,512],[1024,473,512,237]]){
  const pixels=raster(width,height,()=>[100,110,120]);
  const r=analyzeScreenshotRaster({pixels,width,height});
  const sampling=r.source.sampling;
  assert.equal(sampling.gridWidth,expectedWidth);
  assert.equal(sampling.gridHeight,expectedHeight);
  assert.equal(sampling.method,"aspect_preserving_uniform_center_sample");
  assert.equal(sampling.scale,0.5);
  assert.ok(Math.abs((sampling.gridWidth/sampling.gridHeight)/(width/height)-1)<0.005);
  assert.equal(sampling.sampledPixelCount,expectedWidth*expectedHeight);
 }
});
test("caps the analysis sampling grid",()=>{
 const r=analyzeScreenshotRaster({pixels:raster(540,360,()=>[100,110,120]),width:540,height:360,maxSampleSide:9999});
 assert.ok(r.source.sampling.gridWidth<=512&&r.source.sampling.gridHeight<=512);
 assert.equal(r.source.sampling.sampledPixelCount,r.source.sampling.gridWidth*r.source.sampling.gridHeight);
});


test("proposes colored candle-like body and wick geometry without inferring direction",()=>{
 const candles=[
  {x:52,top:68,bodyTop:78,bodyBottom:106,bottom:120,color:[35,210,150]},
  {x:87,top:88,bodyTop:96,bodyBottom:124,bottom:138,color:[235,76,76]},
  {x:122,top:62,bodyTop:73,bodyBottom:99,bottom:110,color:[35,210,150]},
  {x:157,top:108,bodyTop:116,bodyBottom:145,bottom:158,color:[235,76,76]}
 ];
 const pixels=raster(256,256,(x,y)=>{
  if(x<32||x>=224||y<24||y>=232)return[8,8,8];
  const grid=(x%24<2)||(y%24<2),base=grid?150:42;
  for(const c of candles){const center=c.x+2;if(x===center&&y>=c.top&&y<c.bottom)return c.color;if(x>=c.x&&x<c.x+5&&y>=c.bodyTop&&y<c.bodyBottom)return c.color;}
  return[base,base,base];
 });
 const r=analyzeScreenshotRaster({pixels,width:256,height:256,sourceWidth:1024,sourceHeight:1024}),found=r.candleShapeCandidates;
 assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
 assert.ok(found.count>=4,"expected four candle-like geometry candidates");
 for(const c of found.candidates){
  assert.equal(c.classification,"unconfirmed_candle_shape_candidate");assert.equal(c.status,"candidate_only");
  assert.equal(c.confidence,null);assert.equal(c.direction,null);assert.equal(c.directionStatus,"unknown");
  assert.ok(c.geometry.bodyWidthSamples>=2&&c.geometry.bodyHeightSamples>=2);
  assert.ok(c.coordinates.full.sourcePixels.width>0&&c.coordinates.body.sourcePixels.height>0);
  assert.match(c.bodyColor.hex,/^#[0-9a-f]{6}$/);
 }
 assert.equal(r.recognition.candles,null);assert.equal(r.recognition.candleBodies,null);assert.equal(r.recognition.candleWicks,null);
 assert.equal(r.tradeSignals.status,"disabled");assert.equal(r.tradeSignals.buy,null);assert.equal(r.tradeSignals.sell,null);
});

test("does not turn monochrome grid lines into candle-shape candidates",()=>{
 const pixels=raster(256,256,(x,y)=>{
  if(x>=32&&x<224&&y>=24&&y<232){const v=(x%24<2||y%24<2)?235:42;return[v,v,v];}
  return[8,8,8];
 });
 const r=analyzeScreenshotRaster({pixels,width:256,height:256});
 assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
 assert.equal(r.candleShapeCandidates.status,"no_candle_shape_candidates");
 assert.equal(r.candleShapeCandidates.count,0);assert.equal(r.tradeSignals.status,"disabled");
});


function candleFixtureWithOverlay(overlay){
 const candles=[
  {x:52,top:68,bodyTop:78,bodyBottom:106,bottom:120,color:[35,210,150]},
  {x:87,top:88,bodyTop:96,bodyBottom:124,bottom:138,color:[235,76,76]},
  {x:122,top:62,bodyTop:73,bodyBottom:99,bottom:110,color:[35,210,150]},
  {x:157,top:108,bodyTop:116,bodyBottom:145,bottom:158,color:[235,76,76]}
 ];
 return raster(256,256,(x,y)=>{
  if(x<32||x>=224||y<24||y>=232)return[8,8,8];
  const grid=(x%24<2)||(y%24<2),base=grid?150:42;
  for(const c of candles){
   const center=c.x+2;
   if(x===center&&y>=c.top&&y<c.bottom)return c.color;
   if(x>=c.x&&x<c.x+5&&y>=c.bodyTop&&y<c.bodyBottom)return c.color;
  }
  if(overlay.type==="horizontal"&&y>=overlay.y&&y<overlay.y+overlay.thickness)return overlay.color;
  if(overlay.type==="diagonal"&&y===overlay.y+Math.floor((x-32)*overlay.slope))return overlay.color;
  return[base,base,base];
 });
}

test("retains candle-shape candidates when a thin horizontal indicator line crosses all candles",()=>{
 for(const thickness of [1,3]){
  const pixels=candleFixtureWithOverlay({type:"horizontal",y:100,thickness,color:[35,210,150]});
  const r=analyzeScreenshotRaster({pixels,width:256,height:256,sourceWidth:1024,sourceHeight:1024});
  assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
  assert.ok(r.candleShapeCandidates.count>=4,"horizontal line thickness "+thickness+" should not suppress candle bodies");
  assert.equal(r.candleShapeCandidates.evidence.minimumVerticalSupportRunSamples,3);
  for(const c of r.candleShapeCandidates.candidates){
   assert.equal(c.status,"candidate_only");
   assert.equal(c.direction,null);
   assert.equal(c.confidence,null);
  }
 }
});

test("retains candle-shape candidates when a thin diagonal indicator line crosses the chart",()=>{
 const pixels=candleFixtureWithOverlay({type:"diagonal",y:48,slope:0.35,color:[35,210,150]});
 const r=analyzeScreenshotRaster({pixels,width:256,height:256,sourceWidth:1024,sourceHeight:1024});
 assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
 assert.ok(r.candleShapeCandidates.count>=4,"diagonal line should not suppress candle body columns");
 assert.equal(r.tradeSignals.status,"disabled");
});

test("rejects a horizontal colored indicator line without candle bodies",()=>{
 const pixels=raster(256,256,(x,y)=>{
  if(x<32||x>=224||y<24||y>=232)return[8,8,8];
  const grid=(x%24<2)||(y%24<2),base=grid?150:42;
  if(y===100)return[35,210,150];
  return[base,base,base];
 });
 const r=analyzeScreenshotRaster({pixels,width:256,height:256,sourceWidth:1024,sourceHeight:1024});
 assert.equal(r.chartRegionCandidates.status,"candidate_regions_found");
 assert.equal(r.candleShapeCandidates.count,0);
 assert.equal(r.candleShapeCandidates.status,"no_candle_shape_candidates");
 assert.equal(r.tradeSignals.status,"disabled");
});
