import { rerender } from "./creact-dom.js";

export const appConfig = {
  virtualDOM: null,
  appComponent: null,
  container: null,
  updateDOM: null,
}

export default class Creact{
  static createElement(type, props, children){
    let newElement;
    if(type === "text") {
      newElement = { type, value: children };
    }
    else if(typeof type === "string" ) {
      newElement = { type, props, children };
    }
    else if(typeof type === "function"){
      newElement = { type, props, children: type(props, children) };
    }
    else {
      throw new Error("Unexpected component");
    }
    return newElement;
  }

  static createVirtualDOM(appComponent, container){
    const app = appComponent();
    appConfig.virtualDOM = app;
    appConfig.appComponent = appComponent;
    appConfig.container = container;
  }
}

let stateNodes = [];
let stateIndex = 0;

export function useState(initialValue){
  let currentIndex = stateIndex;
  stateNodes[currentIndex] = stateNodes[currentIndex] ?? initialValue;

  function setState(newState){

    stateNodes[currentIndex] = typeof newState === 'function' ? newState(stateNodes[currentIndex]) : newState;
    stateIndex = 0;
    triggerRerender();
  }

  stateIndex++;

  return [ stateNodes[currentIndex], setState ];
}

function triggerRerender(){
  const newVirtualDOM = appConfig.appComponent();
  rerender(newVirtualDOM, appConfig.container);

}