const test=require("node:test");
const assert=require("node:assert/strict");
const {buildTextRecognitionReport,buildTextRecognitionUnavailableReport}=require("./screenshotTextRecognition");
function block(text,x,y,width=50,height=20){return{text,boundingBox:{x,y,width,height}};}
test("right-edge numeric text is a price-axis candidate",()=>{
 const r=buildTextRecognitionReport({text:"1.08452",blocks:[block("1.08452",920,140)]},1000,1000);
 assert.equal(r.status,"recognized_text_found");assert.equal(r.blocks[0].classification,"price_axis_numeric_candidate");assert.equal(r.axisLabelCandidates.length,1);
});
test("bottom time label is an unconfirmed time-axis candidate",()=>{
 const r=buildTextRecognitionReport({blocks:[block("12:35",100,930)]},1000,1000);
 assert.equal(r.blocks[0].classification,"time_axis_label_candidate");
});
test("timeframe and indicator strings remain candidates",()=>{
 const r=buildTextRecognitionReport({text:"M1\nRSI 14",blocks:[block("M1",100,100),block("RSI 14",120,160)]},1000,1000);
 assert.equal(r.timeframeCandidates.length,1);assert.equal(r.indicatorLabelCandidates.length,1);assert.ok(r.blocks.every(x=>x.classificationStatus==="candidate_only"));
});
test("symbol-like uppercase text is not confirmed as an instrument",()=>{
 const r=buildTextRecognitionReport({blocks:[block("EURUSD",300,40)]},1000,1000);
 assert.equal(r.instrumentCandidates.length,1);assert.equal(r.instrumentCandidates[0].classification,"instrument_or_symbol_label_candidate");
});
test("source pixel coordinates are mapped to normalized image coordinates",()=>{
 const r=buildTextRecognitionReport({blocks:[block("42",100,200,50,30)]},1000,1000);
 assert.deepEqual(r.blocks[0].coordinates.sourcePixels,{x:100,y:200,width:50,height:30});
 assert.deepEqual(r.blocks[0].coordinates.normalized,{x:.1,y:.2,width:.05,height:.03});assert.equal(r.blocks[0].confidence,null);
});
test("out-of-image OCR bounds are clipped and marked",()=>{
 const r=buildTextRecognitionReport({blocks:[block("X",980,990,60,30)]},1000,1000);
 assert.deepEqual(r.blocks[0].coordinates.sourcePixels,{x:980,y:990,width:20,height:10});assert.equal(r.blocks[0].coordinates.clippedToImage,true);
});
test("empty OCR result does not fabricate text",()=>{
 const r=buildTextRecognitionReport({text:"",blocks:[]},1000,1000);
 assert.equal(r.status,"no_text_detected");assert.deepEqual(r.blocks,[]);assert.equal(r.recognizedText,"");
});
test("native module absence is explicit and local",()=>{
 const r=buildTextRecognitionUnavailableReport("native_module_unavailable","Expo Go does not include this module.",800,600);
 assert.equal(r.status,"native_module_unavailable");assert.equal(r.localOnly,true);assert.equal(r.confidence,null);
});
