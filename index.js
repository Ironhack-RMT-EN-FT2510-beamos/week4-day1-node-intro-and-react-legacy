
console.log("testing using react")

// console.log(React) // the library used for components and react tools
// console.log(ReactDOM) // library to manage the virtual DOM

// real DOM
const app = document.querySelector("#app") 

// virtual DOM
const root = ReactDOM.createRoot(app) 


// this is me telling React to render this information in the real DOM via the virtual DOM
// root.render(
  //   <>
  //     <h1>Hello Word with React</h1>
  //     <p>this is a subtitle</p>
  //     <h3>the name of the user is: <span>{username}</span></h3>
  //   </>
  // ) 
  
  // JSX is a mix of Javascript + XML
  
  // Components
  
function MyComponent() {

  let username = "Sarah"

  return (
    <>
      <h1>Hello Word with React</h1>
      <p>this is a subtitle</p>
      <h3>the name of the user is: <span>{username}</span></h3>
    </>
  )
}

// root.render( MyComponent() )
root.render( <MyComponent /> ) // invoking the component

