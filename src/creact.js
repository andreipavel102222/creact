export const appConfig = {
  virtualDOM: null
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

  static createVirtualDOM(appComponent){
    const app = appComponent();
    appConfig.virtualDOM = app;
  }
}