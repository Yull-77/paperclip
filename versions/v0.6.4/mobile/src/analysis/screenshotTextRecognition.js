"use strict";
const OCR_ENGINE = "expo-ocr-kit@0.1.4";
const INDICATOR_LABEL = /^(?:AO|AC|RSI|MACD|ATR|ADX|CCI|OBV|STOCH(?:ASTIC)?|BOLL(?:INGER)?|BB|EMA|SMA|WMA|VWAP|ICHIMOKU|MFI|WPR)(?:\s|$|\()/i;
const TIMEFRAME_LABEL = /^(?:(?:M|H|D|W|MN)\s*\d{1,3}|\d{1,3}\s*(?:S|SEC|M|MIN|H|D|W))$/i;
const NUMERIC_LABEL = /^[+-]?(?:(?:\d{1,3}(?:[,\s]\d{3})+)|\d+)(?:[.,]\d+)?$/;
const TIME_LABEL = /^(?:(?:[01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|\d{1,2}[./-]\d{1,2}(?:[./-]\d{2,4})?)$/;
function positive(v){return typeof v==="number"&&Number.isFinite(v)&&v>0;}
function classifyRecognizedText(text,center){
 const value=String(text||"").trim().replace(/\s+/g," "),upper=value.toUpperCase();
 const nx=center&&Number.isFinite(center.x)?center.x:null,ny=center&&Number.isFinite(center.y)?center.y:null;
 if(!value)return "empty_text_candidate";
 if(TIMEFRAME_LABEL.test(upper))return "timeframe_label_candidate";
 if(INDICATOR_LABEL.test(upper))return "indicator_label_candidate";
 if(NUMERIC_LABEL.test(value))return nx!==null&&(nx>=.78||nx<=.22)?"price_axis_numeric_candidate":"numeric_text_candidate";
 if(TIME_LABEL.test(value))return ny!==null&&ny>=.72?"time_axis_label_candidate":"time_or_date_text_candidate";
 if(/^[A-Z][A-Z0-9]{2,11}(?:[/:_-][A-Z][A-Z0-9]{2,11})?$/.test(upper)&&/[A-Z]/.test(upper))return "instrument_or_symbol_label_candidate";
 return "other_text_candidate";
}
function buildTextRecognitionUnavailableReport(status,message,w,h){
 return{schemaVersion:"0.1.0",status,engine:OCR_ENGINE,processing:"on_device_native_ocr",localOnly:true,
  source:{width:positive(w)?w:null,height:positive(h)?h:null,coordinateSystem:"top_left_origin_source_image_pixels"},
  recognizedText:null,totalBlockCount:0,returnedBlockCount:0,blocks:[],axisLabelCandidates:[],
  indicatorLabelCandidates:[],instrumentCandidates:[],timeframeCandidates:[],confidence:null,note:message||"OCR result is unavailable."};
}
function buildTextRecognitionReport(raw,w,h){
 if(!raw||typeof raw!=="object")return buildTextRecognitionUnavailableReport("invalid_ocr_result","OCR engine returned no structured result.",w,h);
 const width=positive(w)?w:null,height=positive(h)?h:null,rawBlocks=Array.isArray(raw.blocks)?raw.blocks:[],blocks=[];
 for(const item of rawBlocks){
  if(!item||typeof item.text!=="string"||!item.text.trim())continue;
  const b=item.boundingBox;
  if(!b||![b.x,b.y,b.width,b.height].every(Number.isFinite)||b.width<=0||b.height<=0)continue;
  let coords={sourcePixels:{x:b.x,y:b.y,width:b.width,height:b.height},normalized:null,coordinateStatus:"source_dimensions_unavailable"};
  if(width&&height){
   const x=Math.max(0,Math.min(width,b.x)),y=Math.max(0,Math.min(height,b.y));
   const right=Math.max(x,Math.min(width,b.x+b.width)),bottom=Math.max(y,Math.min(height,b.y+b.height));
   const clipped={x,y,width:right-x,height:bottom-y};
   coords={sourcePixels:clipped,normalized:{x:x/width,y:y/height,width:clipped.width/width,height:clipped.height/height},
    coordinateStatus:"source_image_pixel_bounds",clippedToImage:x!==b.x||y!==b.y||right!==b.x+b.width||bottom!==b.y+b.height};
  }
  const center=coords.normalized?{x:coords.normalized.x+coords.normalized.width/2,y:coords.normalized.y+coords.normalized.height/2}:null;
  blocks.push({id:"ocr-text-"+String(blocks.length+1).padStart(3,"0"),text:item.text.trim(),
   classification:classifyRecognizedText(item.text,center),classificationStatus:"candidate_only",
   recognitionStatus:"ocr_engine_output_not_manually_verified",coordinates:coords,confidence:null,
   source:"local_native_ocr_engine",engine:OCR_ENGINE});
 }
 const select=key=>blocks.filter(v=>v.classification===key);
 const axis=blocks.filter(v=>v.classification==="price_axis_numeric_candidate"||v.classification==="time_axis_label_candidate");
 return{schemaVersion:"0.1.0",status:blocks.length?"recognized_text_found":"no_text_detected",engine:OCR_ENGINE,
  backend:"Apple Vision on iOS; Google ML Kit on Android",processing:"on_device_native_ocr",localOnly:true,
  source:{width,height,coordinateSystem:"top_left_origin_source_image_pixels"},
  recognizedText:typeof raw.text==="string"?raw.text:blocks.map(v=>v.text).join("\n"),
  totalBlockCount:rawBlocks.length,returnedBlockCount:blocks.length,blocks,axisLabelCandidates:axis,
  indicatorLabelCandidates:select("indicator_label_candidate"),instrumentCandidates:select("instrument_or_symbol_label_candidate"),
  timeframeCandidates:select("timeframe_label_candidate"),confidence:null,
  note:"Recognized strings and role mappings are unverified candidates. Axis calibration and semantic verification are not implemented."};
}
module.exports={OCR_ENGINE,classifyRecognizedText,buildTextRecognitionReport,buildTextRecognitionUnavailableReport};
