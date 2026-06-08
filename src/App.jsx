// function Header() {
// return <h1> This is header </h1>
// }

// function Hero() {
// return <h1> this is hero </h1>
// }

// function Footer() {
// return <h1> This is footer </h1>
// }

// function App() {
// return <div>
// <Header/>
// <Hero/>
// <Footer/>

// </div>

// }

// export default App;

//----------------------------------------------------------------------------------
//----------------------------------------------------------------------------------

// function User(sonu){
// return <h1> my name is {sonu.name} </h1>
// }

// function App(){
// return <div>
// <User name="Altaf" />
// <User name="Nishant" />
// <User name="Hamza" />

// </div>
// }

// export default App;


//----------------------------------------------------------------------------------
//----------------------------------------------------------------------------------

// function Altaf(props){
// return <h1> my name is {props.name} </h1>
// }

// function App(){
// return <div>
// <Altaf name="sonu" />
// <Altaf name="Nishant" />
// <Altaf name="Hamza" />
// </div>
// }

// export default App;

// import {useState} from 'react';

// function App() {
// const [count, setCount] = useState(0);

// return <div className="text-center mt-20">
// <h1 className="text-2xl font-bold mx-2"> {count} </h1>
// <button className="bg-blue-500 text-white px-4 py-2 mx-2 rounded" onClick={()=> setCount(count+1)}> Increase + </button>
// <button className="bg-red-500 text-white px-4 py-2 mx-2 rounded" onClick={()=> setCount(count-1)}> Decrease - </button>

// </div>
// }

// export default App;



// import {useState} from 'react';

// function App(){
// const [name, setName] = useState('');

// return <div>

// <input

// type='text'
// placeholder='Enter your name'
// onChange={(e)=> setName(e.target.value)}

// />

// <h1> Hello {name} </h1>

// </div>

// }

// export default App;