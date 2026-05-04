//main service worker
//
import { TabManager } from "./tab-manager.js";

console.log("Hello from Serifize");

chrome.tabs.onCreated.addListener((tab) => {
  console.log("New tab created", tab.id);
});

chrome.tabs.onRemoved.addListener((tab) => {
  console.log("Goodbye tab");
});
