import AppComponent from "./app.js";
import CReact, { appConfig } from "./src/creact.js";
import { render } from "./src/creact-dom.js"

const container = document.getElementById('container');
CReact.createVirtualDOM(AppComponent);
render(appConfig.virtualDOM, container);



