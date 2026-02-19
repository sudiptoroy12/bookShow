
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Movies from './pages/Movies'
import Details from './pages/Details'
import SeatsLayout from './pages/SeatsLayout'
import Mybookings from './pages/Mybookings'
import FavMovies from './pages/FavMovies'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Toaster } from 'react-hot-toast'
import Layouts from './pages/admin/Layouts'
import Dashboard from './pages/admin/Dashboard'
import AddShows from './pages/admin/AddShows'
import ListShows from './pages/admin/ListShows'
import ListBooking from './pages/admin/ListBooking'

const App = () => {

  const isAdminRoute = useLocation().pathname.startsWith("/admin")
  return (
    <>
    <Toaster/>
    {!isAdminRoute && <Navbar/>}
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/movies' element={<Movies/>}/>
      <Route path='/movies/:id' element={<Details/>}/>
      <Route path='/movies/:id/:date' element={<SeatsLayout/>}/>
      <Route path='/my-booking' element={<Mybookings/>}/>
      <Route path='/favorite' element={<FavMovies/>}/>
      <Route path='/admin/*' element={<Layouts/>}>
        <Route index element={<Dashboard/>}/>
        <Route path='add-shows' element={<AddShows/>}/>
        <Route path='list-shows' element={<ListShows/>}/>
        <Route path='list-bookings' element={<ListBooking/>}/>

      </Route>
      
    </Routes>
    {!isAdminRoute && <Footer/>}
    </>
  )
}

export default App
