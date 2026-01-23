import Creact from "./src/creact.js";
import CReact, { useState } from "./src/creact.js";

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

const ButtonComponent1 = function() {
  const [firstNumber, setFirstNumber] = useState(5);

  const increaseFirstNumber = () => { console.log("increase first number"); setFirstNumber(firstNumber => firstNumber + 1) }
  const decreaseFirstNumber = () => { setFirstNumber(firstNumber => firstNumber - 1) }

  return CReact.createElement(
    'div', 
    null, 
    [
      CReact.createElement(
        'p', 
        null, 
        [
          CReact.createElement("text", null, "First number is " + firstNumber)
        ]
      ),
      CReact.createElement(
        'button',
        { onclick: increaseFirstNumber} ,
        [
          CReact.createElement('text', null, 'Increase first number')
        ]
      ),
      CReact.createElement(
        'button',
        { onclick: decreaseFirstNumber} ,
        [
          CReact.createElement('text', null, 'Decrease first number')
        ]
      )      
    ]
  )
}

const ButtonComponent2 = function() {
  const [secondNumber, setSecondNumber] = useState(0);

  const increaseSecondNumber = () => { setSecondNumber(secondNumber => secondNumber + 1) }
  const decreaseSecondNumber = () => { setSecondNumber(secondNumber => secondNumber - 1) }

  return CReact.createElement(
    'div', 
    null, 
    [
      CReact.createElement(
        'p', 
        null, 
        [
          CReact.createElement("text", null, "Second number is " + secondNumber)
        ]
      ),
      CReact.createElement(
        'button',
        { onclick: increaseSecondNumber} ,
        [
          CReact.createElement('text', null, 'Increase second number')
        ]
      ),
      CReact.createElement(
        'button',
        { onclick: decreaseSecondNumber} ,
        [
          CReact.createElement('text', null, 'Decrease second number')
        ]
      )      
    ]
  )
}

const AddText = () => {
  const [isAdded, setIsAdded] = useState(false);

  if(!isAdded) {
    return CReact.createElement(
      'div', 
      null, 
      [
        CReact.createElement('br', null, []),
        CReact.createElement(
          'button',
          { onclick: () => {setIsAdded(true)}} ,
          [
            CReact.createElement('text', null, 'Add text')
          ]
        )           
      ]
    )    
  }

  return CReact.createElement(
    'div', 
    null, 
    [
      CReact.createElement('br', null, []),
      CReact.createElement(
        'button',
        { onclick: () => {setIsAdded(true)}} ,
        [
          CReact.createElement('text', null, 'Add text')
        ]
      ),
      CReact.createElement(
        'p', 
        null, 
        [
          CReact.createElement("text", null, "The text is added" )
        ]
      ),           
    ]
  )
}

const AppComponent = () => {
  return CReact.createElement(
    'div',
    null,
    [
      CReact.createElement(GreetingComponent, { name: 'Mircea'}, []),
      CReact.createElement(ButtonComponent1, null, []),
      CReact.createElement(ButtonComponent2, null, []),
      CReact.createElement(AddText, null, [])
    ]
  );
}

export default AppComponent;