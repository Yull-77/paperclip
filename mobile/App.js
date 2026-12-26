import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

import { buildScreenshotObservation, formatFileSize } from "./src/analysis/screenshotObservation";
import { analyzeScreenshotRaster } from "./src/analysis/screenshotVisionCore";
import { scanScreenshotScene } from "./src/analysis/screenshotSceneScanner";
import { createScreenshotRaster } from "./src/analysis/screenshotVisionRuntime";
import { recognizeScreenshotText } from "./src/analysis/screenshotTextRecognitionRuntime";
import { buildTextRecognitionUnavailableReport } from "./src/analysis/screenshotTextRecognition";
import { startTextRecognitionTask } from "./src/analysis/screenshotTextRecognitionTask";
import {
  loadSavedScreenshot,
  removeSavedScreenshot,
  saveScreenshot,
} from "./src/storage/screenshotStorage";
export default function App() {
  const [chartImage, setChartImage] = useState(null);
  const [screenshotObservation, setScreenshotObservation] = useState(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [persistenceStatus, setPersistenceStatus] = useState(
    "Скриншот будет сохранён локально на этом устройстве."
  );
  const [visionAnalysis, setVisionAnalysis] = useState(null);
  const [sceneScan, setSceneScan] = useState(null);
  const [textRecognition, setTextRecognition] = useState(null);
  const [visionStatus, setVisionStatus] = useState("Полный визуальный скан ещё не выполнялся.");
  const [isVisionBusy, setIsVisionBusy] = useState(false);
  const [isTextRecognitionBusy, setIsTextRecognitionBusy] = useState(false);
  const analysisRequestId = useRef(0);

  const runTextRecognition = (asset, shouldCommit) => {
    const sourceWidth = asset && Number.isFinite(asset.width) ? asset.width : null;
    const sourceHeight = asset && Number.isFinite(asset.height) ? asset.height : null;
    return startTextRecognitionTask({
      recognize: () => recognizeScreenshotText(asset.uri, sourceWidth, sourceHeight),
      shouldCommit,
      onStart: () => setIsTextRecognitionBusy(true),
      onResult: (report) => setTextRecognition(report),
      onError: (error) => {
        const message = error && typeof error.message === "string"
          ? error.message
          : "Native OCR recognition failed.";
        setTextRecognition(buildTextRecognitionUnavailableReport(
          "recognition_failed",
          message,
          sourceWidth,
          sourceHeight
        ));
      },
      onFinally: () => setIsTextRecognitionBusy(false),
    });
  };

  const runVisionAnalysis = async (asset, shouldCommit = () => true) => {
    const requestId = ++analysisRequestId.current;
    const isCurrent = () => shouldCommit() && analysisRequestId.current === requestId;

    if (!asset || typeof asset.uri !== "string" || !asset.uri) {
      if (isCurrent()) {
        setVisionStatus("Нет изображения для пиксельной оценки.");
        setVisionAnalysis(null);
        setSceneScan(null);
        setTextRecognition(null);
        setIsVisionBusy(false);
        setIsTextRecognitionBusy(false);
      }
      return;
    }

    if (isCurrent()) {
      setIsVisionBusy(true);
      setIsTextRecognitionBusy(false);
      setTextRecognition(null);
      setVisionStatus("Сканируем всю площадь изображения на нескольких масштабах...");
    }

    // OCR is deliberately detached: a slow native text pass must not delay visual geometry.
    void runTextRecognition(asset, isCurrent);

    try {
      const raster = await createScreenshotRaster(asset.uri);
      const report = analyzeScreenshotRaster({
        pixels:raster.pixels,width:raster.width,height:raster.height,
        sourceWidth:asset.width,sourceHeight:asset.height,
      });
      const fullSceneReport = scanScreenshotScene({
        pixels:raster.pixels,width:raster.width,height:raster.height,
        sourceWidth:asset.width,sourceHeight:asset.height,
      });
      if (isCurrent()) {
        setVisionAnalysis(report);
        setSceneScan(fullSceneReport);
        setVisionStatus("Пиксельная и геометрическая карта готова. OCR выполняется отдельным процессом.");
      }
    } catch (error) {
      if (isCurrent()) {
        setVisionAnalysis(null);
        setSceneScan(null);
        setVisionStatus("Не удалось выполнить пиксельный скан. Результат OCR обрабатывается независимо; исходный скриншот не изменён.");
      }
    } finally {
      if (isCurrent()) setIsVisionBusy(false);
    }
  };

  useEffect(() => {
    let isActive = true;

    const restoreScreenshot = async () => {
      try {
        const saved = await loadSavedScreenshot();
        if (!isActive) return;

        if (saved) {
          setChartImage(saved);
          setScreenshotObservation(buildScreenshotObservation(saved));
          setPersistenceStatus("Сохранённый скриншот восстановлен из памяти приложения.");
          runVisionAnalysis(saved, () => isActive);
        } else {
          setPersistenceStatus("Сохранённого скриншота пока нет.");
        }
      } catch (error) {
        if (isActive) {
          setPersistenceStatus("Не удалось проверить сохранённый скриншот.");
        }
      } finally {
        if (isActive) setIsRestoring(false);
      }
    };

    restoreScreenshot();
    return () => {
      isActive = false;
    };
  }, []);

  const chooseScreenshot = async () => {
    if (isBusy || isRestoring || isVisionBusy || isTextRecognitionBusy) return;
    setIsBusy(true);

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: false,
        quality: 1,
        base64: true,
        preferredAssetRepresentationMode:
          ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedAsset = result.assets[0];
        setPersistenceStatus("Сохраняем копию скриншота на устройстве...");

        const savedAsset = await saveScreenshot(selectedAsset);
        setChartImage(savedAsset);
        setScreenshotObservation(buildScreenshotObservation(savedAsset));
        setPersistenceStatus(
          "Скриншот сохранён локально. Он восстановится после полного закрытия и повторного открытия приложения."
        );
        await runVisionAnalysis(savedAsset);
      }
    } catch (error) {
      setPersistenceStatus(
        chartImage
          ? "Новый скриншот не сохранён. Предыдущая сохранённая копия оставлена без изменений."
          : "Не удалось сохранить выбранный скриншот."
      );
      Alert.alert(
        "Скриншот не сохранён",
        "Не удалось создать и подтвердить локальную копию. Предыдущий сохранённый скриншот не заменён."
      );
    } finally {
      setIsBusy(false);
    }
  };

  const clearScreenshot = async () => {
    if (isBusy || isRestoring || isVisionBusy || isTextRecognitionBusy) return;
    analysisRequestId.current += 1;
    setIsBusy(true);
    setPersistenceStatus("Удаляем сохранённый скриншот...");

    try {
      const result = await removeSavedScreenshot();
      setChartImage(null);
      setScreenshotObservation(null);
      setVisionAnalysis(null);
      setSceneScan(null);
      setTextRecognition(null);
      setIsTextRecognitionBusy(false);
      setVisionStatus("Визуальный скан ожидает новый скриншот.");
      setPersistenceStatus(
        result.dataCleared
          ? "Скриншот удалён из приложения и локального хранилища."
          : "Ссылка на скриншот удалена, но не все локальные данные удалось очистить."
      );
    } catch (error) {
      setPersistenceStatus("Не удалось завершить удаление. Сохранённая копия не подтверждена как удалённая.");
      Alert.alert(
        "Не удалось удалить скриншот",
        "Приложение не подтвердило удаление сохранённой записи. Попробуй ещё раз."
      );
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#08111F" />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>BINARY • INTELLIGENCE</Text>
            <Text style={styles.title}>Анализ графика</Text>
            <Text style={styles.subtitle}>
              Два независимых аналитических ядра. Одно рабочее пространство.
            </Text>
          </View>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>v0.6.5</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>1. Скриншот графика</Text>
          <Text style={styles.sectionHint}>ИСТОЧНИК ДАННЫХ</Text>
        </View>

        <View style={styles.uploadCard}>
          {chartImage ? (
            <>
              <Image
                source={{ uri: chartImage.uri }}
                style={styles.preview}
                resizeMode="contain"
                accessibilityLabel="Выбранный скриншот графика"
              />
              <View style={styles.imageMeta}>
                <Text style={styles.imageName} numberOfLines={1}>
                  {chartImage.fileName || "Выбранный скриншот"}
                </Text>
                <Text style={styles.imageDimensions}>
                  {chartImage.width} × {chartImage.height}
                </Text>
                <Text style={styles.screenshotStatus}>{persistenceStatus}</Text>
              </View>
              <Pressable
                onPress={clearScreenshot}
                disabled={isBusy || isRestoring || isVisionBusy || isTextRecognitionBusy}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.secondaryButtonText}>Убрать скриншот</Text>
              </Pressable>
            </>
          ) : (
            <>
              <View style={styles.uploadIcon}>
                <Text style={styles.uploadIconText}>＋</Text>
              </View>
              <Text style={styles.uploadTitle}>Добавь скриншот графика</Text>
              <Text style={styles.uploadDescription}>
                Выбери изображение из галереи iPhone.
              </Text>
              <Text style={styles.screenshotStatus}>
                {isRestoring ? "Проверяем сохранённый скриншот..." : persistenceStatus}
              </Text>
              <Pressable
                onPress={chooseScreenshot}
                disabled={isBusy || isRestoring || isVisionBusy || isTextRecognitionBusy}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.primaryButtonText}>Выбрать скриншот</Text>
              </Pressable>
            </>
          )}
        </View>

        {screenshotObservation ? (
          <View style={styles.observationCard}>
            <Text style={styles.observationTitle}>2. Карточка входных данных</Text>
            <View style={styles.observationRow}>
              <Text style={styles.observationLabel}>Размер изображения</Text>
              <Text style={styles.observationValue}>
                {screenshotObservation.source.width && screenshotObservation.source.height
                  ? `${screenshotObservation.source.width} × ${screenshotObservation.source.height} px`
                  : "не определён"}
              </Text>
            </View>
            <View style={styles.observationRow}>
              <Text style={styles.observationLabel}>Размер файла</Text>
              <Text style={styles.observationValue}>
                {formatFileSize(screenshotObservation.source.fileSizeBytes)}
              </Text>
            </View>
            <View style={styles.observationRow}>
              <Text style={styles.observationLabel}>Формат</Text>
              <Text style={styles.observationValue}>
                {screenshotObservation.source.mimeType || "не указан"}
              </Text>
            </View>
            <Text style={styles.observationNote}>{screenshotObservation.checks.resolutionNote}</Text>
            <Text style={styles.observationDisclaimer}>
              Метаданные описывают файл. Они не подтверждают содержимое графика.
            </Text>
            <Text style={styles.observationDisclaimer}>
              Точные OHLC, история тиков и скрытые значения индикаторов не содержатся в обычных метаданных скриншота.
            </Text>
          </View>
        ) : null}

        {chartImage ? (
          <View style={styles.visionCard}>
            <Text style={styles.visionTitle}>3. Первичное зрение изображения</Text>
            <Text style={styles.visionStatus}>
              {isVisionBusy ? "ВЫПОЛНЯЕТСЯ ПИКСЕЛЬНАЯ ОЦЕНКА" : visionStatus}
            </Text>
            {visionAnalysis ? (
              <>
                <View style={styles.visionMetricRow}>
                  <Text style={styles.visionMetricLabel}>Контраст P90–P10</Text>
                  <Text style={styles.visionMetricValue}>{visionAnalysis.imageQuality.metrics.contrastP90P10.value} / 255</Text>
                </View>
                <View style={styles.visionMetricRow}>
                  <Text style={styles.visionMetricLabel}>Активность границ</Text>
                  <Text style={styles.visionMetricValue}>{(visionAnalysis.imageQuality.metrics.edgeDensity.value * 100).toFixed(1)}%</Text>
                </View>
                <View style={styles.visionMetricRow}>
                  <Text style={styles.visionMetricLabel}>Средняя яркость</Text>
                  <Text style={styles.visionMetricValue}>{visionAnalysis.imageQuality.metrics.averageLuminance.value} / 255</Text>
                </View>
                <View style={styles.visionMetricRow}>
                  <Text style={styles.visionMetricLabel}>Копия для анализа</Text>
                  <Text style={styles.visionMetricValue}>{visionAnalysis.source.analysisWidth} × {visionAnalysis.source.analysisHeight} px</Text>
                </View>
                <View style={styles.visionMetricRow}>
                  <Text style={styles.visionMetricLabel}>Сетка пиксельного анализа</Text>
                  <Text style={styles.visionMetricValue}>{visionAnalysis.source.sampling.gridWidth} × {visionAnalysis.source.sampling.gridHeight}</Text>
                </View>
                <Text style={styles.visionSubheading}>Кандидаты области графика: {visionAnalysis.chartRegionCandidates.regions.length}</Text>
                {visionAnalysis.chartRegionCandidates.regions.length ? (
                  visionAnalysis.chartRegionCandidates.regions.map(region => (
                    <View key={region.id} style={styles.visionRegion}>
                      <Text style={styles.visionRegionTitle}>{region.id} · НЕ ПОДТВЕРЖДЕНО</Text>
                      <Text style={styles.visionRegionText}>
                        X {region.coordinates.sourcePixels.x}, Y {region.coordinates.sourcePixels.y}
                        {" · "} {region.coordinates.sourcePixels.width} × {region.coordinates.sourcePixels.height} px
                      </Text>
                      <Text style={styles.visionRegionText}>
                        Геометрическая оценка {region.geometricScore.toFixed(3)} · не вероятность распознавания
                      </Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.visionDisclaimer}>Геометрический кандидат не найден. Это не доказывает, что графика на изображении нет.</Text>
                )}
                <Text style={styles.visionDisclaimer}>Кандидаты построены по геометрии пиксельной детализации. Ни один участок не подтверждён как график.</Text>
                <Text style={styles.visionSubheading}>Кандидаты прямых линий: H {visionAnalysis.lineCandidates.horizontalCount} · V {visionAnalysis.lineCandidates.verticalCount}</Text>
                {visionAnalysis.lineCandidates.lines.slice(0,4).map(line => (
                  <View key={line.id} style={styles.visionRegion}>
                    <Text style={styles.visionRegionTitle}>{line.orientation === "horizontal" ? "ГОРИЗОНТАЛЬНЫЙ" : "ВЕРТИКАЛЬНЫЙ"} · НЕ ПОДТВЕРЖДЕНО</Text>
                    <Text style={styles.visionRegionText}>
                      X {line.coordinates.sourcePixels.x}, Y {line.coordinates.sourcePixels.y}
                      {" · "} {line.coordinates.sourcePixels.width} × {line.coordinates.sourcePixels.height} px
                    </Text>
                    <Text style={styles.visionRegionText}>
                      Поддержка {Math.round(line.supportRatio * 100)}% · контраст {line.meanContrast}
                    </Text>
                  </View>
                ))}
                <Text style={styles.visionDisclaimer}>
                  Это контрастные геометрические фрагменты, а не подтверждённые линии сетки, оси или тени свечей.
                </Text>

                <Text style={styles.visionSubheading}>Кандидаты форм свечей: {visionAnalysis.candleShapeCandidates.count}</Text>
                {visionAnalysis.candleShapeCandidates.candidates.length ? (
                  visionAnalysis.candleShapeCandidates.candidates.slice(0,6).map(candidate => (
                    <View key={candidate.id} style={styles.visionRegion}>
                      <Text style={styles.visionRegionTitle}>{candidate.id} · НЕ ПОДТВЕРЖДЕНО</Text>
                      <Text style={styles.visionRegionText}>
                        Общая форма: X {candidate.coordinates.full.sourcePixels.x}, Y {candidate.coordinates.full.sourcePixels.y}
                        {" · "} {candidate.coordinates.full.sourcePixels.width} × {candidate.coordinates.full.sourcePixels.height} px
                      </Text>
                      <Text style={styles.visionRegionText}>
                        Тело: X {candidate.coordinates.body.sourcePixels.x}, Y {candidate.coordinates.body.sourcePixels.y}
                        {" · "} {candidate.coordinates.body.sourcePixels.width} × {candidate.coordinates.body.sourcePixels.height} px
                      </Text>
                      <Text style={styles.visionRegionText}>
                        Цвет {candidate.bodyColor.hex} · верхний выступ {candidate.geometry.upperExtensionSamples} · нижний {candidate.geometry.lowerExtensionSamples}
                      </Text>
                      <Text style={styles.visionRegionText}>Направление: НЕ ОПРЕДЕЛЕНО</Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.visionDisclaimer}>Цветные формы с подходящей геометрией не обнаружены. Это не доказывает отсутствие свечей.</Text>
                )}
                <Text style={styles.visionDisclaimer}>
                  Это только кандидаты по RGB-цвету и геометрии. Монохромные/полые свечи могут не обнаруживаться; цвет не определяет BUY/SELL или направление. Ни один кандидат не подтверждён как настоящая свеча.
                </Text>
                <Text style={styles.visionSubheading}>Кандидаты областей детализации: {visionAnalysis.regionCandidates.regions.length}</Text>
                {visionAnalysis.regionCandidates.regions.slice(0,3).map(region => (
                  <View key={region.id} style={styles.visionRegion}>
                    <Text style={styles.visionRegionTitle}>{region.id} · НЕ ПОДТВЕРЖДЕНО</Text>
                    <Text style={styles.visionRegionText}>
                      X {region.coordinates.sourcePixels.x}, Y {region.coordinates.sourcePixels.y}
                      {" · "} {region.coordinates.sourcePixels.width} × {region.coordinates.sourcePixels.height} px
                    </Text>
                  </View>
                ))}
                <Text style={styles.visionDisclaimer}>
                  Эти показатели не распознают свечи, OHLC, шкалы, подписи или индикаторы. Все кандидаты области графика остаются неподтверждёнными.
                </Text>
              </>
            ) : (
              <Text style={styles.visionDisclaimer}>
                Пиксельные метрики пока недоступны. Исходное изображение сохранено; распознавание графика не заявляется.
              </Text>
            )}
            {!isVisionBusy && !isTextRecognitionBusy ? (
              <Pressable onPress={() => runVisionAnalysis(chartImage)} style={styles.visionRetryButton} accessibilityRole="button">
                <Text style={styles.visionRetryText}>Повторить визуальное сканирование</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}

        {chartImage && sceneScan ? (
          <View style={styles.visionCard}>
            <Text style={styles.visionTitle}>Super Vision Scanner — полная карта изображения</Text>
            <Text style={styles.visionStatus}>ПРОСКАНИРОВАНА ВСЯ ПЛОЩАДЬ КАДРА</Text>
            <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Пространственный охват</Text><Text style={styles.visionMetricValue}>100% кадра · выборочная сетка</Text></View>
            <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Образцы / сетка</Text><Text style={styles.visionMetricValue}>{sceneScan.source.sampling.sampledPixelCount} · {sceneScan.source.sampling.gridWidth} × {sceneScan.source.sampling.gridHeight}</Text></View>
            <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Цветовые компоненты</Text><Text style={styles.visionMetricValue}>{sceneScan.colorComponents.count}</Text></View>
             <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Кандидат области графика</Text><Text style={styles.visionMetricValue}>{sceneScan.chartRegionCandidates.count}</Text></View>
             {sceneScan.chartRegionCandidates.selected ? (
               <View style={styles.visionRegion}>
                 <Text style={styles.visionRegionTitle}>ОБЛАСТЬ ГРАФИКА · НЕ ПОДТВЕРЖДЕНА</Text>
                 <Text style={styles.visionRegionText}>X {sceneScan.chartRegionCandidates.selected.coordinates.sourcePixels.x}, Y {sceneScan.chartRegionCandidates.selected.coordinates.sourcePixels.y} · {sceneScan.chartRegionCandidates.selected.coordinates.sourcePixels.width} × {sceneScan.chartRegionCandidates.selected.coordinates.sourcePixels.height} px</Text>
                 <Text style={styles.visionRegionText}>Вертикальных структур {sceneScan.chartRegionCandidates.selected.evidence.verticalFeatureCount} · красных {sceneScan.chartRegionCandidates.selected.evidence.redComponents} · зелёных {sceneScan.chartRegionCandidates.selected.evidence.greenComponents}</Text>
                 <Text style={styles.visionRegionText}>Геометрический балл {sceneScan.chartRegionCandidates.selected.geometricScore} · не вероятность</Text>
               </View>
             ) : (
               <Text style={styles.visionDisclaimer}>Область графика не локализована. Поиск свечей по всему экрану не выполняется, чтобы не принимать элементы интерфейса за свечи.</Text>
             )}
            <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Кандидаты геометрии свечей внутри области</Text><Text style={styles.visionMetricValue}>{sceneScan.candleCandidates.count}</Text></View>
            <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Линейные фрагменты</Text><Text style={styles.visionMetricValue}>H {sceneScan.lineCandidates.horizontalCount} · V {sceneScan.lineCandidates.verticalCount}</Text></View>
            <View style={styles.visionMetricRow}><Text style={styles.visionMetricLabel}>Текстоподобные области</Text><Text style={styles.visionMetricValue}>{sceneScan.textLikeRegions.count}</Text></View>
            <Text style={styles.visionSubheading}>Многоуровневая карта</Text>
            {sceneScan.multiScaleMaps.map(level => (
              <View key={level.tileSize} style={styles.visionRegion}>
                <Text style={styles.visionRegionTitle}>МАСШТАБ {level.tileSize} PX</Text>
                <Text style={styles.visionRegionText}>{level.columns} × {level.rows} плиток · активных {level.tiles.filter(tile => tile.active).length} · всего {level.tileCount}</Text>
              </View>
            ))}
            <Text style={styles.visionSubheading}>Крупные цветовые компоненты</Text>
            {sceneScan.colorComponents.candidates.slice(0, 5).map(item => (
              <View key={item.id} style={styles.visionRegion}>
                <Text style={styles.visionRegionTitle}>{item.colorFamily.toUpperCase()} · {item.shapeHint}</Text>
                <Text style={styles.visionRegionText}>X {item.coordinates.sourcePixels.x}, Y {item.coordinates.sourcePixels.y} · {item.coordinates.sourcePixels.width} × {item.coordinates.sourcePixels.height} px · {item.pixelCount} образцов</Text>
                <Text style={styles.visionRegionText}>RGB {item.meanColor.red}, {item.meanColor.green}, {item.meanColor.blue} · НЕ ПОДТВЕРЖДЕНО</Text>
              </View>
            ))}
            <Text style={styles.visionSubheading}>Геометрия свечей — неподтверждённые кандидаты</Text>
            {sceneScan.candleCandidates.candidates.slice(0, 8).map(item => (
              <View key={item.id} style={styles.visionRegion}>
                <Text style={styles.visionRegionTitle}>{item.bodyAppearance === "filled" ? "ЗАПОЛНЕННОЕ ТЕЛО" : item.bodyAppearance === "hollow_or_outline" ? "ПОЛОЕ / КОНТУРНОЕ ТЕЛО" : "ФОРМА НЕ ОПРЕДЕЛЕНА"} · НЕ ПОДТВЕРЖДЕНО</Text>
                <Text style={styles.visionRegionText}>Тело: X {item.coordinates.body.sourcePixels.x}, Y {item.coordinates.body.sourcePixels.y} · {item.coordinates.body.sourcePixels.width} × {item.coordinates.body.sourcePixels.height} px</Text>
                <Text style={styles.visionRegionText}>Полная форма: X {item.coordinates.full.sourcePixels.x}, Y {item.coordinates.full.sourcePixels.y} · {item.coordinates.full.sourcePixels.width} × {item.coordinates.full.sourcePixels.height} px</Text>
                <Text style={styles.visionRegionText}>Верхняя тень: {item.geometry.upperWickSamples} образцов · нижняя: {item.geometry.lowerWickSamples} · RGB {item.bodyColor ? item.bodyColor.red + "/" + item.bodyColor.green + "/" + item.bodyColor.blue : "не определён"}</Text>
                <Text style={styles.visionRegionText}>Направление не выводится · геометрический балл {item.geometry.shapeScore} (не вероятность)</Text>
              </View>
            ))}
            <Text style={styles.visionDisclaimer}>Сканер не определяет направление рынка, не создаёт BUY/SELL и не выбирает вход. Это самостоятельный модуль восприятия изображения.</Text>
          </View>
        ) : null}

        {chartImage ? (
          <View style={styles.visionCard}>
            <Text style={styles.visionTitle}>Локальное OCR и текстовые метки</Text>
            <View style={styles.visionMetricRow}>
              <Text style={styles.visionMetricLabel}>Статус OCR</Text>
              <Text style={styles.visionMetricValue}>{isTextRecognitionBusy ? "ВЫПОЛНЯЕТСЯ ОТДЕЛЬНО" : textRecognition ? textRecognition.status : "ожидает"}</Text>
            </View>
            <View style={styles.visionMetricRow}>
              <Text style={styles.visionMetricLabel}>Текстовых блоков</Text>
              <Text style={styles.visionMetricValue}>{textRecognition ? textRecognition.returnedBlockCount || 0 : "—"}</Text>
            </View>
            {isTextRecognitionBusy ? (
              <Text style={styles.visionDisclaimer}>OCR выполняется независимо от геометрического сканирования. Карта пикселей и свечных кандидатов может быть готова раньше.</Text>
            ) : null}
            {textRecognition && textRecognition.status === "native_module_unavailable" ? (
              <Text style={styles.visionDisclaimer}>Нативный OCR недоступен в этом runtime. Для распознавания через Apple Vision на iPhone нужен development build с expo-ocr-kit. Пиксельное и геометрическое зрение работает независимо.</Text>
            ) : null}
            {textRecognition && (textRecognition.status === "recognition_failed" || textRecognition.status === "invalid_ocr_result") ? (
              <Text style={styles.visionDisclaimer}>OCR завершился ошибкой. Текст не подменяется догадками. {textRecognition.note}</Text>
            ) : null}
            {textRecognition ? textRecognition.blocks.slice(0, 12).map(item => (
              <View key={item.id} style={styles.visionRegion}>
                <Text style={styles.visionRegionTitle}>{item.classification.replace(/_/g, " ").toUpperCase()} · КАНДИДАТ</Text>
                <Text style={styles.visionRegionText}>{item.text}</Text>
                <Text style={styles.visionRegionText}>
                  X {Math.round(item.coordinates.sourcePixels.x)}, Y {Math.round(item.coordinates.sourcePixels.y)}
                  {" · "} {Math.round(item.coordinates.sourcePixels.width)} × {Math.round(item.coordinates.sourcePixels.height)} px
                </Text>
                <Text style={styles.visionRegionText}>Источник: локальный OCR · уверенность провайдера не передана</Text>
              </View>
            )) : null}
            {textRecognition && textRecognition.status === "no_text_detected" ? (
              <Text style={styles.visionDisclaimer}>OCR-модуль вернул 0 текстовых блоков. Это не доказывает отсутствие текста на изображении.</Text>
            ) : null}
            {!textRecognition && !isTextRecognitionBusy ? (
              <Text style={styles.visionDisclaimer}>Результат OCR ещё не получен.</Text>
            ) : null}
            <Text style={styles.visionDisclaimer}>Цифры у краёв и временные метки классифицируются только как кандидаты осей. Названия инструмента, таймфрейма и индикаторов не подтверждаются без отдельной проверки.</Text>
          </View>
        ) : null}

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>4. Аналитические ядра</Text>
          <Text style={styles.sectionHint}>РАЗДЕЛЬНАЯ РАБОТА</Text>
        </View>

        <View style={styles.engineCard}>
          <View style={styles.engineTopRow}>
            <Text style={styles.engineIndex}>01</Text>
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>НЕ ПОДКЛЮЧЕНО</Text>
            </View>
          </View>
          <Text style={styles.engineName}>Binary Indicator Lab</Text>
          <Text style={styles.engineDescription}>
            Существующая логика сигналов. Не заменяется новым алгоритмом.
          </Text>
        </View>

        <View style={styles.engineCard}>
          <View style={styles.engineTopRow}>
            <Text style={styles.engineIndex}>02</Text>
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>НЕ ПОДКЛЮЧЕНО</Text>
            </View>
          </View>
          <Text style={styles.engineName}>Интеллект700</Text>
          <Text style={styles.engineDescription}>
            Аналитический контекст, сценарии и оценка опасных состояний рынка.
          </Text>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>5. Итоговое решение</Text>
          <Text style={styles.sectionHint}>ОБЩЕЕ ЯДРО</Text>
        </View>

        <View style={styles.decisionCard}>
          <Text style={styles.decisionStatus}>АНАЛИЗ ЕЩЁ НЕ ВЫПОЛНЯЕТСЯ</Text>
          <Text style={styles.decisionTitle}>Решение не сформировано</Text>
          <Text style={styles.decisionDescription}>
            Сигналы BUY / SELL / WAIT не выдаются, пока оба аналитических ядра
            не подключены и не проверены. Сейчас доступен только импорт
            и просмотр скриншота.
          </Text>
        </View>

        <Text style={styles.footer}>
          Binary Intelligence · v0.6.5 · 26.12.2026
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#08111F",
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 36,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  eyebrow: {
    color: "#69D6B0",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.8,
    marginBottom: 9,
  },
  title: {
    color: "#F4F7FB",
    fontSize: 29,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  subtitle: {
    color: "#8E9BAE",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
    maxWidth: 265,
  },
  versionBadge: {
    backgroundColor: "#142A36",
    borderColor: "#285344",
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 2,
  },
  versionText: {
    color: "#82E2C1",
    fontSize: 11,
    fontWeight: "700",
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#E8EEF6",
    fontSize: 16,
    fontWeight: "700",
  },
  sectionHint: {
    color: "#718198",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  uploadCard: {
    minHeight: 220,
    backgroundColor: "#101D2D",
    borderColor: "#26364A",
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  uploadIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#16372F",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  uploadIconText: {
    color: "#7CE0B8",
    fontSize: 30,
    fontWeight: "400",
    lineHeight: 34,
  },
  uploadTitle: {
    color: "#F0F4F8",
    fontSize: 16,
    fontWeight: "700",
  },
  uploadDescription: {
    color: "#91A0B4",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 7,
    marginBottom: 18,
    maxWidth: 260,
  },
  primaryButton: {
    backgroundColor: "#55C79E",
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 22,
    minWidth: 190,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#071A17",
    fontSize: 14,
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.78,
  },
  preview: {
    width: "100%",
    height: 230,
    backgroundColor: "#08111F",
    borderRadius: 12,
  },
  imageMeta: {
    width: "100%",
    marginTop: 12,
    marginBottom: 12,
  },
  imageName: {
    color: "#E9F0F7",
    fontSize: 12,
    fontWeight: "700",
  },
  imageDimensions: {
    color: "#8090A4",
    fontSize: 11,
    marginTop: 4,
  },
  secondaryButton: {
    borderColor: "#42536A",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  secondaryButtonText: {
    color: "#B8C4D3",
    fontSize: 12,
    fontWeight: "700",
  },
  screenshotStatus: {
    color: "#82E2C1",
    fontSize: 11,
    lineHeight: 16,
    marginTop: 7,
  },
  observationCard: {
    backgroundColor: "#101D2D",
    borderColor: "#345044",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 22,
  },
  observationTitle: {
    color: "#E8EEF6",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 14,
  },
  observationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 7,
    borderBottomColor: "#26364A",
    borderBottomWidth: 1,
  },
  observationLabel: {
    color: "#91A0B4",
    fontSize: 12,
    flex: 1,
    marginRight: 12,
  },
  observationValue: {
    color: "#EAF2F7",
    fontSize: 12,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "right",
  },
  observationNote: {
    color: "#E9BE72",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 13,
  },
  observationDisclaimer: {
    color: "#91A0B4",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 9,
  },
  visionCard: { backgroundColor: "#101D2D", borderColor: "#345044", borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 22 },
  visionTitle: { color: "#E8EEF6", fontSize: 15, fontWeight: "800", marginBottom: 10 },
  visionStatus: { color: "#79DDB8", fontSize: 11, lineHeight: 17, fontWeight: "700", marginBottom: 9 },
  visionMetricRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 7, borderBottomColor: "#26364A", borderBottomWidth: 1 },
  visionMetricLabel: { color: "#91A0B4", fontSize: 11, flex: 1, marginRight: 8 },
  visionMetricValue: { color: "#EAF2F7", fontSize: 11, fontWeight: "700", textAlign: "right" },
  visionSubheading: { color: "#E8EEF6", fontSize: 12, fontWeight: "800", marginTop: 13, marginBottom: 6 },
  visionRegion: { backgroundColor: "#0C1826", borderColor: "#2D4052", borderWidth: 1, borderRadius: 9, padding: 9, marginTop: 6 },
  visionRegionTitle: { color: "#E9BE72", fontSize: 10, fontWeight: "800" },
  visionRegionText: { color: "#A0ADBE", fontSize: 10, marginTop: 4 },
  visionDisclaimer: { color: "#91A0B4", fontSize: 11, lineHeight: 17, marginTop: 11 },
  visionRetryButton: { alignSelf: "flex-start", borderColor: "#42536A", borderWidth: 1, borderRadius: 9, paddingHorizontal: 12, paddingVertical: 8, marginTop: 11 },
  visionRetryText: { color: "#B8C4D3", fontSize: 10, fontWeight: "700" },
  engineCard: {
    backgroundColor: "#101D2D",
    borderColor: "#26364A",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  engineTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  engineIndex: {
    color: "#6B7D93",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  pendingBadge: {
    backgroundColor: "#332B1D",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  pendingText: {
    color: "#E9BE72",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  engineName: {
    color: "#F0F4F8",
    fontSize: 16,
    fontWeight: "800",
  },
  engineDescription: {
    color: "#91A0B4",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  decisionCard: {
    backgroundColor: "#111C2A",
    borderColor: "#5A492B",
    borderWidth: 1,
    borderRadius: 16,
    padding: 17,
    marginTop: 1,
  },
  decisionStatus: {
    color: "#E9BE72",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  decisionTitle: {
    color: "#F0F4F8",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 9,
  },
  decisionDescription: {
    color: "#A0ADBE",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },
  footer: {
    color: "#58677B",
    fontSize: 10,
    textAlign: "center",
    marginTop: 24,
  },
});
