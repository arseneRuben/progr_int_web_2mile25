import './App.css';
import Login from './Login';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import SignUp from './SignUp';
import Weather from './hooksComponents/Weather';
import WeatherEffect from './hooksComponents/WeatherEffect';
import WeatherProvider from './hooksComponents/context/WeatherProvider';
import WeatherDisplay from './hooksComponents/context/WeatherDisplay';
import WeatherController from './hooksComponents/context/WeatherController';
import WeatherApp from './hooksComponents/reducer/WeatherApp';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/signin' element={<Login/>}> </Route>
        <Route path='/signup' element={<SignUp/>}> </Route>
        <Route path='/usestate' element={<Weather/>}> </Route>
        <Route path='/useeffect' element={<WeatherEffect/>}> </Route>
         <Route path='/usereducer' element={<WeatherApp/>}> </Route>
        <Route path='/usecontext' element={
           <WeatherProvider>
            <WeatherDisplay />
            <WeatherController/>
          </WeatherProvider>
        }> </Route>
      </Routes>
    
    </BrowserRouter>
  );
}

export default App;
