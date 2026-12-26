const MAX_SAMPLE_SIDE = 256;
const TILE_COLUMNS = 12;
const TILE_ROWS = 12;
const EDGE_THRESHOLD = 22;

function positiveInt(v) { return Number.isInteger(v) && v > 0; }
function assertRaster(input) {
  if (!input || typeof input !== "object") throw new Error("A decoded pixel raster is required.");
  if (!positiveInt(input.width) || !positiveInt(input.height)) throw new Error("Raster dimensions must be positive integers.");
  if (!(input.pixels instanceof Uint8Array || input.pixels instanceof Uint8ClampedArray)) throw new Error("Pixels must be an 8-bit RGBA typed array.");
  if (input.pixels.length !== input.width * input.height * 4) throw new Error("RGBA pixel length does not match raster dimensions.");
}
function percentile(histogram, total, p) {
  const target = Math.max(1, Math.ceil(total * p));
  let n = 0;
  for (let i = 0; i < 256; i += 1) { n += histogram[i]; if (n >= target) return i; }
  return 255;
}
function makeGrid(pixels, width, height, maxSide) {
  const gridWidth = Math.min(width, maxSide);
  const gridHeight = Math.min(height, maxSide);
  const values = new Uint8Array(gridWidth * gridHeight);
  const histogram = new Uint32Array(256);
  let sum = 0, squares = 0;
  for (let gy = 0; gy < gridHeight; gy += 1) {
    const sy = Math.min(height - 1, Math.floor((gy + 0.5) * height / gridHeight));
    for (let gx = 0; gx < gridWidth; gx += 1) {
      const sx = Math.min(width - 1, Math.floor((gx + 0.5) * width / gridWidth));
      const o = (sy * width + sx) * 4;
      const lum = Math.max(0, Math.min(255, Math.round(0.2126 * pixels[o] + 0.7152 * pixels[o+1] + 0.0722 * pixels[o+2])));
      values[gy * gridWidth + gx] = lum;
      histogram[lum] += 1; sum += lum; squares += lum * lum;
    }
  }
  const count = values.length;
  const mean = sum / count;
  const sd = Math.sqrt(Math.max(0, squares / count - mean * mean));
  const p10 = percentile(histogram, count, 0.1);
  const p90 = percentile(histogram, count, 0.9);
  let edges = 0, comparisons = 0;
  for (let y = 0; y < gridHeight; y += 1) for (let x = 0; x < gridWidth; x += 1) {
    const v = values[y * gridWidth + x];
    if (x + 1 < gridWidth) { comparisons++; if (Math.abs(v - values[y * gridWidth + x + 1]) >= EDGE_THRESHOLD) edges++; }
    if (y + 1 < gridHeight) { comparisons++; if (Math.abs(v - values[(y + 1) * gridWidth + x]) >= EDGE_THRESHOLD) edges++; }
  }
  return { values, gridWidth, gridHeight, count, mean, sd, p10, p90, contrast: p90 - p10, edgeDensity: comparisons ? edges / comparisons : 0 };
}
function tileActivity(grid) {
  const columns = Math.min(TILE_COLUMNS, grid.gridWidth);
  const rows = Math.min(TILE_ROWS, grid.gridHeight);
  const tiles = [];
  for (let ty = 0; ty < rows; ty++) {
    const y0 = Math.floor(ty * grid.gridHeight / rows);
    const y1 = Math.max(y0 + 1, Math.floor((ty + 1) * grid.gridHeight / rows));
    for (let tx = 0; tx < columns; tx++) {
      const x0 = Math.floor(tx * grid.gridWidth / columns);
      const x1 = Math.max(x0 + 1, Math.floor((tx + 1) * grid.gridWidth / columns));
      let sum = 0, squares = 0, count = 0, edges = 0, comparisons = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const v = grid.values[y * grid.gridWidth + x]; sum += v; squares += v * v; count++;
        if (x + 1 < x1) { comparisons++; if (Math.abs(v - grid.values[y * grid.gridWidth + x + 1]) >= EDGE_THRESHOLD) edges++; }
        if (y + 1 < y1) { comparisons++; if (Math.abs(v - grid.values[(y + 1) * grid.gridWidth + x]) >= EDGE_THRESHOLD) edges++; }
      }
      const mean = count ? sum / count : 0;
      const sd = Math.sqrt(Math.max(0, count ? squares / count - mean * mean : 0));
      const edgeDensity = comparisons ? edges / comparisons : 0;
      const score = Math.min(1, sd / 64) * 0.45 + Math.min(1, edgeDensity / 0.3) * 0.55;
      tiles.push({ x: tx, y: ty, x0, y0, x1, y1, score, active: sd >= 9 && edgeDensity >= 0.035 });
    }
  }
  return { columns, rows, tiles };
}
function componentsOfActiveTiles(tileGrid) {
  const { columns, rows, tiles } = tileGrid;
  const seen = new Uint8Array(tiles.length);
  const directions = [[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
  const result = [];
  for (let i = 0; i < tiles.length; i++) {
    if (seen[i] || !tiles[i].active) continue;
    const queue = [i]; seen[i] = 1; const group = []; let head = 0;
    while (head < queue.length) {
      const t = tiles[queue[head++]]; group.push(t);
      for (const [dx,dy] of directions) {
        const x = t.x + dx, y = t.y + dy;
        if (x < 0 || y < 0 || x >= columns || y >= rows) continue;
        const ni = y * columns + x;
        if (!seen[ni] && tiles[ni].active) { seen[ni] = 1; queue.push(ni); }
      }
    }
    if (group.length < 3) continue;
    const b = group.reduce((a,t) => ({
      x0: Math.min(a.x0,t.x0), y0: Math.min(a.y0,t.y0),
      x1: Math.max(a.x1,t.x1), y1: Math.max(a.y1,t.y1),
      tileX0: Math.min(a.tileX0,t.x), tileY0: Math.min(a.tileY0,t.y),
      tileX1: Math.max(a.tileX1,t.x), tileY1: Math.max(a.tileY1,t.y),
      score: a.score+t.score,
    }), {x0:Infinity,y0:Infinity,x1:0,y1:0,tileX0:Infinity,tileY0:Infinity,tileX1:0,tileY1:0,score:0});
    const width = b.x1-b.x0, height = b.y1-b.y0;
    if (width < 2 || height < 2) continue;
    result.push({...b,width,height,tileWidth:b.tileX1-b.tileX0+1,tileHeight:b.tileY1-b.tileY0+1,tileCount:group.length,activityScore:b.score/group.length});
  }
  return result.sort((a,b) => (b.width*b.height-a.width*a.height) || (b.activityScore-a.activityScore));
}
function clamp01(value) { return Math.max(0, Math.min(1, value)); }
function buildChartRegionCandidates(components, grid, sourceWidth, sourceHeight) {
  const gridArea=grid.gridWidth*grid.gridHeight;
  const candidates=components.map(c=>{
    const normalized={x:c.x0/grid.gridWidth,y:c.y0/grid.gridHeight,width:c.width/grid.gridWidth,height:c.height/grid.gridHeight};
    const aspectRatio=c.width/c.height, areaFraction=c.width*c.height/gridArea;
    const widthFraction=normalized.width, heightFraction=normalized.height;
    const tileBoundsArea=c.tileWidth*c.tileHeight, tileCoverage=tileBoundsArea?c.tileCount/tileBoundsArea:0;
    // Broad geometry gates only; this does not recognize a chart.
    const eligible=c.tileCount>=4&&widthFraction>=0.4&&heightFraction>=0.2&&areaFraction>=0.08&&areaFraction<=0.9&&aspectRatio>=0.45&&aspectRatio<=6.5&&tileCoverage>=0.2;
    if(!eligible)return null;
    const sizeScore=clamp01((areaFraction-0.08)/0.32), widthScore=clamp01(widthFraction/0.75), heightScore=clamp01(heightFraction/0.7);
    const shapeScore=1-clamp01(Math.abs(Math.log(aspectRatio/1.5))/2.5), coverageScore=clamp01(tileCoverage), activityScore=clamp01(c.activityScore);
    const geometricScore=sizeScore*0.25+widthScore*0.15+heightScore*0.15+shapeScore*0.15+coverageScore*0.2+activityScore*0.1;
    const x0=Math.max(0,Math.min(sourceWidth-1,Math.floor(normalized.x*sourceWidth)));
    const y0=Math.max(0,Math.min(sourceHeight-1,Math.floor(normalized.y*sourceHeight)));
    const x1=Math.max(x0+1,Math.min(sourceWidth,Math.ceil((normalized.x+normalized.width)*sourceWidth)));
    const y1=Math.max(y0+1,Math.min(sourceHeight,Math.ceil((normalized.y+normalized.height)*sourceHeight)));
    return {normalized,sourcePixels:{x:x0,y:y0,width:x1-x0,height:y1-y0},aspectRatio:Number(aspectRatio.toFixed(3)),areaFraction:Number(areaFraction.toFixed(4)),widthFraction:Number(widthFraction.toFixed(4)),heightFraction:Number(heightFraction.toFixed(4)),tileCoverage:Number(tileCoverage.toFixed(4)),activeTileCount:c.tileCount,geometricScore:Number(geometricScore.toFixed(4))};
  }).filter(Boolean).sort((a,b)=>b.geometricScore-a.geometricScore);
  return candidates.slice(0,3).map((c,i)=>({
    id:"chart-region-candidate-"+(i+1),value:"possible_chart_plot_area",classification:"unconfirmed_candidate",
    coordinates:{normalized:c.normalized,sourcePixels:c.sourcePixels},confidence:null,geometricScore:c.geometricScore,
    evidence:{aspectRatio:c.aspectRatio,areaFraction:c.areaFraction,widthFraction:c.widthFraction,heightFraction:c.heightFraction,tileCoverage:c.tileCoverage,activeTileCount:c.activeTileCount},
    source:"local_pixel_texture_and_region_geometry",status:"candidate_only",
    note:"Геометрический кандидат; не подтверждён как область графика."
  }));
}
function buildVisualLineCandidates(grid, chartRegion, sourceWidth, sourceHeight) {
  if (!chartRegion || !chartRegion.coordinates || !chartRegion.coordinates.normalized) {
    return { status:"unavailable_no_chart_region_candidate", horizontalCount:0, verticalCount:0, lines:[], note:"Нет области-кандидата; поиск линий не выполнялся." };
  }
  const box = chartRegion.coordinates.normalized;
  const x0 = Math.max(0, Math.min(grid.gridWidth - 1, Math.floor(box.x * grid.gridWidth)));
  const y0 = Math.max(0, Math.min(grid.gridHeight - 1, Math.floor(box.y * grid.gridHeight)));
  const x1 = Math.max(x0 + 1, Math.min(grid.gridWidth, Math.ceil((box.x + box.width) * grid.gridWidth)));
  const y1 = Math.max(y0 + 1, Math.min(grid.gridHeight, Math.ceil((box.y + box.height) * grid.gridHeight)));
  const regionWidth = x1 - x0;
  const regionHeight = y1 - y0;
  if (regionWidth < 12 || regionHeight < 12) {
    return { status:"no_line_candidates", horizontalCount:0, verticalCount:0, lines:[], note:"Область слишком мала для поиска протяжённых линейных фрагментов." };
  }

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const mapBounds = (left, top, right, bottom) => {
    const nx = left / grid.gridWidth, ny = top / grid.gridHeight;
    const nr = right / grid.gridWidth, nb = bottom / grid.gridHeight;
    const sx = clamp(Math.floor(nx * sourceWidth), 0, sourceWidth - 1);
    const sy = clamp(Math.floor(ny * sourceHeight), 0, sourceHeight - 1);
    const sr = clamp(Math.ceil(nr * sourceWidth), sx + 1, sourceWidth);
    const sb = clamp(Math.ceil(nb * sourceHeight), sy + 1, sourceHeight);
    return {
      normalized:{x:nx,y:ny,width:(right-left)/grid.gridWidth,height:(bottom-top)/grid.gridHeight},
      sourcePixels:{x:sx,y:sy,width:sr-sx,height:sb-sy}
    };
  };

  const collect = (orientation) => {
    const isHorizontal = orientation === "horizontal";
    const axisStart = isHorizontal ? y0 + 1 : x0 + 1;
    const axisEnd = isHorizontal ? y1 - 1 : x1 - 1;
    const crossStart = isHorizontal ? x0 + 1 : y0 + 1;
    const crossEnd = isHorizontal ? x1 - 1 : y1 - 1;
    const crossLength = crossEnd - crossStart;
    const axisLength = axisEnd - axisStart;
    const minimumLength = Math.max(8, Math.floor(crossLength * (isHorizontal ? 0.32 : 0.16)));
    const active = [];

    for (let axis = axisStart; axis < axisEnd; axis += 1) {
      let supported = 0, contrastSum = 0, samples = 0;
      for (let cross = crossStart; cross < crossEnd; cross += 1) {
        const center = isHorizontal ? grid.values[axis * grid.gridWidth + cross] : grid.values[cross * grid.gridWidth + axis];
        const before = isHorizontal ? grid.values[(axis - 1) * grid.gridWidth + cross] : grid.values[cross * grid.gridWidth + axis - 1];
        const after = isHorizontal ? grid.values[(axis + 1) * grid.gridWidth + cross] : grid.values[cross * grid.gridWidth + axis + 1];
        const contrast = Math.abs(center - ((before + after) / 2));
        samples += 1;
        if (contrast >= EDGE_THRESHOLD) { supported += 1; contrastSum += contrast; }
      }
      const supportRatio = samples ? supported / samples : 0;
      const meanContrast = supported ? contrastSum / supported : 0;
      active.push({axis, active:supportRatio >= 0.58 && meanContrast >= EDGE_THRESHOLD, supportRatio, meanContrast});
    }

    const runs = [];
    let run = [];
    const flush = () => {
      if (!run.length) return;
      const responseBandSamples = run.length;
      const supportRatio = run.reduce((sum,item)=>sum+item.supportRatio,0)/responseBandSamples;
      const meanContrast = run.reduce((sum,item)=>sum+item.meanContrast,0)/responseBandSamples;
      // Neighbor-contrast responses can extend one sample beyond a thin line at each edge.
      // Trim that response band before applying the geometric thickness gate.
      const trim = responseBandSamples >= 3 ? 1 : 0;
      const start = run[0].axis + trim, end = run[run.length-1].axis + 1 - trim;
      const thickness = end - start;
      if (thickness >= 1 && thickness <= 3 && crossLength >= minimumLength) {
        const bounds = isHorizontal ? mapBounds(x0,start,x1,end) : mapBounds(start,y0,end,y1);
        runs.push({
          orientation,
          coordinates:bounds,
          thicknessSamples:thickness,
          responseBandSamples,
          supportRatio:Number(supportRatio.toFixed(4)),
          meanContrast:Number(meanContrast.toFixed(2)),
          source:"local_adjacent_pixel_contrast",
          classification:"unconfirmed_visual_line_candidate",
          status:"candidate_only",
          confidence:null,
          note:"Контрастный линейный фрагмент; не подтверждён как сетка, ось или тень свечи."
        });
      }
      run = [];
    };
    for (const item of active) {
      if (item.active) run.push(item);
      else flush();
    }
    flush();
    return runs.sort((a,b)=>(b.supportRatio-a.supportRatio)||(b.meanContrast-a.meanContrast)).slice(0,8);
  };

  const horizontal = collect("horizontal");
  const vertical = collect("vertical");
  const lines = [...horizontal,...vertical].map((line,index)=>({
    id:"visual-line-candidate-"+(index+1),
    ...line
  }));
  return {
    status:lines.length ? "line_candidates_found" : "no_line_candidates",
    horizontalCount:horizontal.length,
    verticalCount:vertical.length,
    lines,
    note:"Найдены только геометрические контрастные фрагменты. Они не классифицированы как линии сетки, оси или свечные тени."
  };
}
function metric(value, unit) {
  return { value, unit, coordinates: null, confidence: null, source: "decoded_rgba_pixels", status: "measured" };
}
function analyzeScreenshotRaster(input) {
  assertRaster(input);
  const sourceWidth = positiveInt(input.sourceWidth) ? input.sourceWidth : input.width;
  const sourceHeight = positiveInt(input.sourceHeight) ? input.sourceHeight : input.height;
  const maxSide = positiveInt(input.maxSampleSide) ? Math.min(input.maxSampleSide,512) : MAX_SAMPLE_SIDE;
  const grid = makeGrid(input.pixels,input.width,input.height,maxSide);
  const components = componentsOfActiveTiles(tileActivity(grid));
  const chartRegions = buildChartRegionCandidates(components,grid,sourceWidth,sourceHeight);
  const lineCandidates = buildVisualLineCandidates(grid,chartRegions[0],sourceWidth,sourceHeight);
  const regions = components.slice(0,5).map((c,i) => {
    const normalized = {x:c.x0/grid.gridWidth,y:c.y0/grid.gridHeight,width:c.width/grid.gridWidth,height:c.height/grid.gridHeight};
    return {
      id:"visual-detail-"+(i+1),
      value:"unclassified_visual_detail_region",
      classification:"unconfirmed_candidate",
      coordinates:{
        normalized,
        sourcePixels:{
          x:Math.max(0,Math.floor(normalized.x*sourceWidth)),
          y:Math.max(0,Math.floor(normalized.y*sourceHeight)),
          width:Math.max(1,Math.ceil(normalized.width*sourceWidth)),
          height:Math.max(1,Math.ceil(normalized.height*sourceHeight)),
        },
      },
      confidence:null,
      activityScore:Number(c.activityScore.toFixed(4)),
      tileCount:c.tileCount,
      source:"local_pixel_texture_and_edge_metrics",
      status:"candidate_only",
      note:"Область визуальной детализации; не подтверждена как график, свечи или рыночный объект.",
    };
  });
  const flags = [];
  if (grid.contrast < 18) flags.push("low_pixel_contrast");
  if (grid.edgeDensity < 0.012) flags.push("low_visible_edge_activity");
  return {
    schemaVersion:"0.1.0",
    pipelineVersion:"0.1.0",
    source:{
      type:"local_screenshot_raster",
      analysisWidth:input.width,
      analysisHeight:input.height,
      sourceWidth,
      sourceHeight,
      sampling:{method:"uniform_center_sample",gridWidth:grid.gridWidth,gridHeight:grid.gridHeight,sampledPixelCount:grid.count},
    },
    imageQuality:{
      status:flags.length ? "manual_review_recommended" : "pixel_metrics_collected",
      flags,
      metrics:{
        averageLuminance:metric(Number(grid.mean.toFixed(2)),"0-255"),
        luminanceStandardDeviation:metric(Number(grid.sd.toFixed(2)),"0-255"),
        contrastP90P10:metric(grid.contrast,"0-255"),
        edgeDensity:metric(Number(grid.edgeDensity.toFixed(4)),"0-1"),
        sampledPixelCount:metric(grid.count,"pixels"),
      },
      note:"Измерения пикселей уменьшенной копии. Это не оценка читаемости свечей или пригодности графика для торговли.",
    },
    regionCandidates:{
      status:regions.length ? "candidate_regions_found" : "no_candidate_found",
      classification:"unconfirmed",
      regions,
      note:"Области с локальной визуальной детализацией; не подтверждены как график.",
    },
    chartRegionCandidates:{
      status:chartRegions.length ? "candidate_regions_found" : "no_candidate_found",
      classification:"unconfirmed",regions:chartRegions,
      note:"Геометрический поиск крупных областей детализации. Ни одна область не подтверждена как график.",
    },
    lineCandidates,
    recognition:{
      status:"not_implemented",chartRegion:"not_confirmed",candles:null,candleBodies:null,candleWicks:null,
      priceScale:null,timeScale:null,gridLines:null,labels:null,visibleIndicators:null,
      instrument:null,timeframe:null,ohlc:null,
    },
    tradeSignals:{status:"disabled",buy:null,sell:null,wait:null},
  };
}
module.exports={analyzeScreenshotRaster,assertRaster,MAX_SAMPLE_SIDE};
