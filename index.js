import AppComponent from "./app.js";
import CReact, { appConfig } from "./src/creact.js";
import { renderDOM, rerender } from "./src/creact-dom.js"

const container = document.getElementById('container');
appConfig.updateDOM = rerender;

CReact.createVirtualDOM(AppComponent, container);
renderDOM(null, appConfig.virtualDOM, container);

console.log(appConfig.virtualDOM);