import AsyncStorage from "@react-native-async-storage/async-storage";

const {
  createAnalysisHistoryStorage,
} = require("./analysisHistoryStorageCore");

const historyStorage = createAnalysisHistoryStorage({
  getItem: (key) => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
  removeItem: (key) => AsyncStorage.removeItem(key),
});

export const listAnalysisHistory = historyStorage.list;
export const appendAnalysisHistoryEntry = historyStorage.append;
export const removeAnalysisHistoryEntry = historyStorage.remove;
export const clearAnalysisHistory = historyStorage.clear;
