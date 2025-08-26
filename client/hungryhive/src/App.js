import { Route, Routes, Outlet } from 'react-router-dom';
import './App.css';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import Admin from './Components/Admin/Admin';
import Home from './Components/Home/Home'
import UserProfile from './Components/UserProfile/UserProfile'
import RestaurantList from './Components/Business-owner/RestaurantList/RestaurantList';
import AddEditRestaurant from './Components/Business-owner/AddEditRestaurant/AddEditRestaurant';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import RestaurantProfile from './Components/Users/RestaurantProfile/RestaurantProfile'
import CommonNavbar from './Components/CommonNavbar/CommonNavbar';
import ResultsDisplay from './Components/ResultsDisplay/ResultsDisplay'

function App() {
  // Layout for Admin and Business Owner routes with navbar
  const NavbarLayout = () => (
    <>
      <CommonNavbar />
      <Outlet /> {/* Render child routes here */}
    </>
  );

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/userprofile" element={<UserProfile />}></Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
          <Route path="/home" element={<Home />} />
          <Route path="/restaurantProfile" element={<RestaurantProfile />} />
          <Route path="/restaurantDisplay" element={<ResultsDisplay />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<NavbarLayout />}> {/* Apply Navbar for Admin */}
            <Route path="/admin" element={<Admin />} />
          </Route>
        </Route>
        
        <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
          <Route element={<NavbarLayout />}>
            <Route path="/businessOwner/restaurants" element={<RestaurantList />} />
            <Route path="/businessOwner/restaurants/new" element={<AddEditRestaurant />} />
            <Route path="/businessOwner/restaurants/edit/:id" element={<AddEditRestaurant />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
