import AppComponent from "./app.js";
import CReact, { appConfig } from "./src/creact.js";
import { render, rerender } from "./src/creact-dom.js"

const container = document.getElementById('container');
appConfig.updateDOM = rerender;

CReact.createVirtualDOM(AppComponent, container);
render(appConfig.virtualDOM, container);