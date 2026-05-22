import Example from './components/example';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import HomePage from './components/home';

function App() {
  return(
    <BrowserRouter>
    
    <Routes>
      <Route path="/" exact element = {<HomePage/>}/>
      <Route path="/example" exact element = {<Example/>}/>
    </Routes>

    </BrowserRouter>
  );  
};

export default App;