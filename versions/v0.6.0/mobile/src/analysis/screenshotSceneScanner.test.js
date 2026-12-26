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
 assert.equal(r.ocr.status,"not_implemented");assert.equal(r.semanticRecognition.status,"not_implemented");
 assert.equal(r.semanticRecognition.candles,null);assert.equal(r.tradingAnalysis.status,"outside_scanner_scope");assert.equal(r.tradingAnalysis.signals,null);
});
test("is deterministic and distinguishes sample density from full-frame coverage",()=>{
 const p=raster(256,192,x=>x%20<4?[40,210,150]:[22,22,22]),args={pixels:p,width:256,height:192,sourceWidth:1024,sourceHeight:768,maxSampleSide:64};
 const a=scanScreenshotScene(args),b=scanScreenshotScene(args);assert.deepEqual(a,b);
 assert.equal(a.source.sampling.sampledFractionOfAnalysisRaster,.0833);assert.equal(a.source.sampling.fullFrameSpatialCoverage,true);
 assert.equal(a.semanticRecognition.instrument,null);
});
