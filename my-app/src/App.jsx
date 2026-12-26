import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Navbar } from './component/navbar/Navbar'
import { ThemeProvider } from '@emotion/react'
import { darkTheme } from './Theme/DarkTheme'
import CssBaseline from '@mui/material/CssBaseline'
import Home from './component/Home/Home'
import RestaurantDetails from './component/Restaurant/RestaurantDetails'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Navbar></Navbar>
        {/* <Home></Home> */}
        <RestaurantDetails></RestaurantDetails>

      </ThemeProvider>
    </div>
  );
}

export default App
