import AppComponent from "./app.js";
import CReact, { appConfig } from "./src/creact.js";

const container = document.getElementById('container');

console.log(appConfig.virtualDOM);

CReact.createVirtualDOM(AppComponent);

console.log(appConfig.virtualDOM);


