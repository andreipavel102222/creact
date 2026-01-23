import { appConfig } from "./creact.js";

function createDOMElement(virtualDOMElement) {
  let domElement;
  
  /**
   * check if element is a string and create textNode
   */
  if(virtualDOMElement.type === 'text') {
    domElement = document.createTextNode(virtualDOMElement.value);
    virtualDOMElement.ref = domElement;
    return domElement;
  }
  /**
   * check if element is a component
   * if it is a component, it has one child and we create that child
   */
  if(typeof virtualDOMElement.type === 'function') {
    return createDOMElement(virtualDOMElement.children[0]);
  }

  /**
   * if it is an HTML element, create new DOM element
   */
  domElement = document.createElement(virtualDOMElement.type);
  virtualDOMElement.ref = domElement;

  /**
   * attach props to the newly created element
   */
  if(virtualDOMElement.props && typeof virtualDOMElement.props === 'object'){
    updateProps({}, virtualDOMElement, domElement);
  }


  /**
   * loop through children array and create dom element for each child
   * the parent for each child is this dom element
   */
  if(virtualDOMElement.children && virtualDOMElement.children.length > 0) {
    virtualDOMElement.children.forEach( (child) => {
      domElement.appendChild(createDOMElement(child));
    })
  }

  return domElement;
}

function updateStyle(virtualDOMElement, newVirtualDOMElement, dom){
  for (const key in virtualDOMElement.props.style) {
    if(!(key in newVirtualDOMElement.props.style)){
      dom.style[key] = "";
    }
  }

  for (const key in newVirtualDOMElement.props.style) {
    if(virtualDOMElement.props.style[key] !== newVirtualDOMElement.props.style[key]){
      dom.style[key] = newVirtualDOMElement.props.style[key];
    }
  }
}

function updateProps(virtualDOMElement, newVirtualDOMElement, dom){
  if(typeof virtualDOMElement.type === 'function') return;

  for(const key in virtualDOMElement.props) {
    if(!(key in newVirtualDOMElement.props)){
      if(key === "style") {
        updateStyle(virtualDOMElement, {}, dom);
      }
      else{
        dom[key] = null;
      }
    }
  }

  for(const key in newVirtualDOMElement.props) {
    if(!('props' in virtualDOMElement) || virtualDOMElement.props[key] !== newVirtualDOMElement.props[key]){
      if(key === "style"){
        updateStyle(virtualDOMElement, newVirtualDOMElement, dom);
      }
      else{
        dom[key] = newVirtualDOMElement.props[key];
      }
    }
  }
}

function updateChildren(virtualDOMElement, newVirtualDOMElement, domElement){
  const maxChildren = Math.max(virtualDOMElement.children.length, newVirtualDOMElement.children.length);

  for(let i = 0; i < maxChildren; i++) {
    if(!newVirtualDOMElement.children[i] && virtualDOMElement.children[i]) {
      // delete old element, it can be a dom element or a component(nested component)
    }
    renderDOM(virtualDOMElement.children[i], newVirtualDOMElement.children[i], domElement);
  }
}

export function renderDOM(virtualDOMElement, newVirtualDOMElement, container) {
  /**
   * if the new element does not exist in the old virtualDOM, add the new element
   * in DOM.
   */
  if(!virtualDOMElement) {
    const newDOMElement = createDOMElement(newVirtualDOMElement);
    container.appendChild(newDOMElement);
    return;
  }

  /**
   * if new element has another type than old element, remove the old DOM element,
   * create a new DOM element and attach it to the container
   */
  if(virtualDOMElement.type !== newVirtualDOMElement.type) {
    const newDOMElement = createDOMElement(newVirtualDOMElement);
    if(typeof virtualDOMElement.type === 'function') {
      container.replaceChild(newDOMElement, virtualDOMElement.children[0].ref);
    }
    else {
      container.replaceChild(newDOMElement, virtualDOMElement.ref);
    }
    return;
  }

  /**
   * if both components are the same function, update children
   */
  if(typeof virtualDOMElement.type === 'function') {
    updateChildren(virtualDOMElement, newVirtualDOMElement, container);
    return;
  }

  /**
   * if element is a text node, change text content
   */
  if(virtualDOMElement.type === 'text'){
    virtualDOMElement.ref.textContent = newVirtualDOMElement.value;
    newVirtualDOMElement.ref = virtualDOMElement.ref; 
    return;
  }

  /**
   * if new element has the same type as old element, update props and children
   */
  updateProps(virtualDOMElement, newVirtualDOMElement, virtualDOMElement.ref);
  updateChildren(virtualDOMElement, newVirtualDOMElement, virtualDOMElement.ref); 
  newVirtualDOMElement.ref = virtualDOMElement.ref;
}

export function rerender(newVirtualDOM) {
  const container = appConfig.container;
  const virtualDOM = appConfig.virtualDOM;
  renderDOM(virtualDOM, newVirtualDOM, container);
  appConfig.virtualDOM = newVirtualDOM;
}