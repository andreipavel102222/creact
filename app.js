import CReact from "./src/creact.js";

const NameComponent = (props) => {
  return CReact.createElement(
    'span',
    null,
    [
      CReact.createElement('text', null, props.name)
    ]
  )
}

const GreetingComponent = function(props) {
  return CReact.createElement(
    'h1',
    null, 
    [
      CReact.createElement('text', null, 'Hi '),
      CReact.createElement(
        NameComponent,
        props, 
        []
      ),
      CReact.createElement('text', null, ' from CReact.'),
    ],
  )
}

const ButtonComponent = function() {
  return CReact.createElement(
    'button',
    { onclick: () => {console.log('click')}},
    [
      CReact.createElement('text', null, 'Click me')
    ]
  )
}

const AppComponent = () => {
  return CReact.createElement(
    'div',
    null,
    [
      CReact.createElement(GreetingComponent, { name: 'Mircea'}, []),
      CReact.createElement(ButtonComponent, null, [])
    ]
  );
}

export default AppComponent;