import ReactDOM from 'react-dom/client';
import React from 'react';
import './App.css';

import Datas from './components/header';


const coloring={
  color:'yellow'
}

function App() {
  return(
    <>
    <div style={coloring} >hello</div>
    <Datas  name={20} age={21} warrior={false}/>
    <Datas name="Nabi" age={23} warrior={true}/>

   
    </>
  )
}

export default App;
