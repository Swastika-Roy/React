// function App(){
//   return <div>
//     <h1>Hello</h1>
//     <h2>Not hello</h2>
//   </div>
// }

// export default App


// import React from 'react'

// const App = () => {
// const a = 10
// const age = 19
//     return (
//       <div>
//       <h1>Hello {a} </h1>
//       <h2>Hello 2 {age}</h2>
//       </div>
//     )
// }
 

// export default App




// import React from 'react'

// const App = () => {
//   let user = "Roy"


// const abc = () => {
//   console.log("Hello")
// }


// const changeUser = () =>{
//   user = "Kanu"
// }


//     return (
//       <div>
//       <h1>Username is {user}</h1>
//       <button onClick={changeUser}>Change User</button>
//       </div>
    
//     )
// }
 

// export default App

//hooks - special type of functions,in react for space management we use hooks



//By React
// import React, { useState } from 'react'

// const App = () => {

// const [a, setA] = useState(10)

// const changeA = () => {
//    console.log("chal ")
//    setA(60)
// }

//   return (
//     <div>
//       <h1>Value of a is {a}</h1>
//       <button onClick={changeA}>ChangeA</button>
//       </div>
//   )
// }

// export default App



// import React, { useState } from 'react'

// const App = () => {
//   const [num, setNum] = useState(0)

//   return (
//     <div>
//       <h3>Number is {num}</h3>

//       <button onClick={() => setNum(num + 10)}>
//         Increment
//       </button>

//       <button 
//       onClick={() => setNum(num - 10)}>
//         Decrement
//       </button>
//     </div>
//   )
// }

// export default App


// import React from 'react'

// const App = () => {
//   return (
//     <div>
//       <h2 className="text-5xl bg-red-700 text-black">
//         HELLO GUYS
//       </h2>
//       <h2>Hello</h2>
//     </div>
//   )
// }

// export default App


//Form handling 

// import { Input } from 'postcss'
// import React from 'react'

// const App = () => {

// const submitHandler = (e) => {
//      e.preventDefault()
//      console.log("Submittedc")
// }

//   return (
//     <div>
//       <form onSubmit={(e) => {
//      submitHandler(e) 
//      }}  >
//     <input className='px-4 py-3 text-xl m-5 text-white rounded'
//     type='text' placeholder='Enter your name '></input>
//     <button className='px-4 py-3 m-5 text-xl text-white font-semibold bg-emerald-600 rounded'>Submit </button>
//       </form>
//     </div>
//   )
// }

// export default App



import React from 'react'
import name from './components/Header'
import Header from './components/Header'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
    
    <Header />
    
    <Footer />
    </>
  )
}

export default App
