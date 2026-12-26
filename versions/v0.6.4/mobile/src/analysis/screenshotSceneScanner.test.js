const test=require("node:test");
const assert=require("node:assert/strict");
const {scanScreenshotScene}=require("./screenshotSceneScanner");
function raster(w,h,fn){const pixels=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=fn(x,y),o=(y*w+x)*4;pixels[o]=c[0];pixels[o+1]=c[1];pixels[o+2]=c[2];pixels[o+3]=255;}return pixels;}
test("validates raster dimensions, type and exact RGBA length",()=>{
 assert.throws(()=>scanScreenshotScene({pixels:new Uint8Array(4),width:0,height:1}),/positive integers/);
 assert.throws(()=>scanScreenshotScene({pixels:[0,0,0,255],width:1,height:1}),/8-bit RGBA/);
 assert.throws(()=>scanScreenshotScene({pixels:new Uint8Array(8),width:1,height:1}),/does not match/);
});
test("scans chromatic regions across the whole frame",()=>{
 const p=raster(128,96,(x,y)=>x>=96&&x<=116&&y>=7&&y<=24?[238,52,62]:x>=12&&x<=32&&y>=62&&y<=80?[36,210,145]:[14,18,26]);
 const r=scanScreenshotScene({pixels:p,width:128,height:96,sourceWidth:512,sourceHeight:384});
 assert.equal(r.processingMode,"full_frame_multiscale_visual_scan");assert.equal(r.source.sampling.fullFrameSpatialCoverage,true);
 assert.ok(r.colorComponents.count>=2);assert.ok(r.colorComponents.candidates.some(v=>v.coordinates.normalized.x>.7&&v.coordinates.normalized.y<.3));
 assert.ok(r.colorComponents.candidates.every(v=>v.status==="candidate_only"&&v.confidence===null));
});
test("builds spatially mapped 16/32/64-pixel scan scales",()=>{
 const r=scanScreenshotScene({pixels:raster(128,96,(x,y)=>(x+y)%17<2?[210,210,210]:[32,32,32]),width:128,height:96});
 assert.deepEqual(r.multiScaleMaps.map(v=>v.tileSize),[16,32,64]);assert.equal(r.multiScaleMaps[0].tiles.length,48);
 assert.ok(r.multiScaleMaps.every(level=>level.tiles.every(t=>t.coordinates.sourcePixels.width>0&&t.coordinates.sourcePixels.height>0)));
});
test("finds horizontal and vertical line fragments throughout the frame",()=>{
 const r=scanScreenshotScene({pixels:raster(96,96,(x,y)=>y===23||x===71?[245,245,245]:[12,12,12]),width:96,height:96});
 assert.ok(r.lineCandidates.horizontalCount>=1);assert.ok(r.lineCandidates.verticalCount>=1);
 assert.ok(r.lineCandidates.candidates.every(v=>v.status==="candidate_only"&&v.confidence===null));
});
test("keeps OCR and semantic recognition unavailable and excludes trade outputs",()=>{
 const r=scanScreenshotScene({pixels:raster(64,64,()=>[30,30,30]),width:64,height:64});
 assert.equal(r.ocr.status,"not_implemented");assert.equal(r.semanticRecognition.status,"partial_unconfirmed_geometry");
 assert.deepEqual(r.semanticRecognition.candles,[]);assert.equal(r.tradingAnalysis.status,"outside_scanner_scope");assert.equal(r.tradingAnalysis.signals,null);
});
test("is deterministic and distinguishes sample density from full-frame coverage",()=>{
 const p=raster(256,192,x=>x%20<4?[40,210,150]:[22,22,22]),args={pixels:p,width:256,height:192,sourceWidth:1024,sourceHeight:768,maxSampleSide:64};
 const a=scanScreenshotScene(args),b=scanScreenshotScene(args);assert.deepEqual(a,b);
 assert.equal(a.source.sampling.gridWidth,64);assert.equal(a.source.sampling.gridHeight,48);
 assert.equal(a.source.sampling.sampledFractionOfAnalysisRaster,.0625);assert.equal(a.source.sampling.fullFrameSpatialCoverage,true);
 assert.equal(a.source.sampling.scale,.25);
 assert.equal(a.semanticRecognition.instrument,null);
});

test("preserves portrait and landscape frame geometry when applying the sample-side limit",()=>{
 for(const [width,height,maxSampleSide,expectedWidth,expectedHeight] of [[473,1024,128,59,128],[1024,473,128,128,59]]){
  const r=scanScreenshotScene({pixels:raster(width,height,()=>[42,50,58]),width,height,maxSampleSide});
  const sampling=r.source.sampling;
  assert.equal(sampling.gridWidth,expectedWidth);assert.equal(sampling.gridHeight,expectedHeight);
  assert.equal(sampling.method,"aspect_preserving_uniform_full_frame_center_sampling");
  assert.equal(sampling.scale,.125);
  assert.ok(Math.abs((sampling.gridWidth/sampling.gridHeight)/(width/height)-1)<0.01);
 }
});

function candlestickFixture(){
 const items=[
  {x:34,top:34,bodyTop:43,bodyBottom:66,bottom:76,kind:"filled",color:[235,235,235]},
  {x:72,top:48,bodyTop:57,bodyBottom:79,bottom:88,kind:"hollow",color:[235,235,235]},
  {x:110,top:30,bodyTop:40,bodyBottom:60,bottom:72,kind:"filled",color:[40,210,155]},
  {x:148,top:53,bodyTop:62,bodyBottom:85,bottom:96,kind:"hollow",color:[230,230,230]}
 ];
 return raster(220,128,(x,y)=>{
  for(const candle of items){
   const left=candle.x,right=candle.x+8,wick=x===candle.x+4&&y>=candle.top&&y<candle.bottom;
   const inside=x>=left&&x<right&&y>=candle.bodyTop&&y<candle.bodyBottom;
   const border=inside&&(x===left||x===right-1||y===candle.bodyTop||y===candle.bodyBottom-1);
   if(wick)return candle.color;
   if(inside&&(candle.kind==="filled"||border))return candle.color;
  }
  return[34,38,44];
 });
}
test("detects four monochrome and colored filled/hollow candlestick geometries across the full frame",()=>{
 const r=scanScreenshotScene({pixels:candlestickFixture(),width:220,height:128,sourceWidth:880,sourceHeight:512});
 assert.equal(r.candleCandidates.count,4);
 assert.ok(r.candleCandidates.candidates.every(v=>v.status==="candidate_only"&&v.confidence===null&&v.direction===null));
 assert.ok(r.candleCandidates.candidates.some(v=>v.bodyAppearance==="filled"));
 assert.ok(r.candleCandidates.candidates.some(v=>v.bodyAppearance==="hollow_or_outline"));
 assert.equal(r.semanticRecognition.candles.length,4);
});
test("separates candle body and upper/lower wick coordinates",()=>{
 const r=scanScreenshotScene({pixels:candlestickFixture(),width:220,height:128});
 assert.ok(r.candleCandidates.candidates.every(v=>v.geometry.upperWickSamples>0&&v.geometry.lowerWickSamples>0));
 for(const c of r.candleCandidates.candidates){
  assert.ok(c.coordinates.body.sourcePixels.width>0);
  assert.ok(c.coordinates.full.sourcePixels.height>=c.coordinates.body.sourcePixels.height);
  assert.ok(c.coordinates.upperWick&&c.coordinates.lowerWick);
 }
});
test("does not invent candle candidates on a flat image",()=>{
 const r=scanScreenshotScene({pixels:raster(128,96,()=>[32,32,32]),width:128,height:96});
 assert.equal(r.candleCandidates.count,0);
 assert.equal(r.semanticRecognition.candles.length,0);
});
