import { appConfig } from "./creact.js";

function attachStyle(domElement, style) {
  for(const [key, value] of Object.entries(style)) {
    domElement.style[key] = value;
  }
}

function setProps(domElement, props) {
  for(const [key, value] of Object.entries(props)){
    if(key === 'style') {
      attachStyle(domElement, value);
    }
    else {
      domElement[key] = value;
    }
  }  
}

export function render(virtualDOMElement, container) {
  let domElement;
  
  /**
   * check if element is a string and create textNode
   */
  if(virtualDOMElement.type === 'text') {
    domElement = document.createTextNode(virtualDOMElement.value);
    container.appendChild(domElement);
    return;
  }
  /**
   * check if element is a component
   * if it is a component, it has one child and we attach that child 
   * to the container
   */
  if(typeof virtualDOMElement.type === 'function') {
    render(virtualDOMElement.children, container);
    return;
  }

  /**
   * if it is an HTML element, create new DOM element
   */
  domElement = document.createElement(virtualDOMElement.type);

  /**
   * attach props to the newly created element
   */
  if(virtualDOMElement.props && typeof virtualDOMElement.props === 'object'){
    setProps(domElement, virtualDOMElement.props);
  }


  /**
   * loop through children array and create dom element for each child
   * the container for each child is this dom element
   */
  if(virtualDOMElement.children && virtualDOMElement.children.length > 0) {
    virtualDOMElement.children.forEach( child => render(child, domElement))
  }

  /**
   * attach this DOM element to his parent
   */
  container.appendChild(domElement);
}

export function rerender(newVirtualDOM) {
  const container = appConfig.container;
  container.replaceChildren();
  render(newVirtualDOM, container);
}