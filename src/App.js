import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { useEffect, useState } from "react";
import Dashboard from "./Dashboard/Dashboard";
import NotFound from "./Components/Errors/404";
import Register from "./Auth/Register";
import Login from "./Auth/Login";
import Marketplace from "./Dashboard/Marketplace";
import './index.css'
import Artisans from "./Dashboard/Artisans";
import CreateService from "./Dashboard/CreateService";
import Settings from "./Dashboard/Settings";
import BookService from "./Dashboard/BookService";
import PasswordSettings from "./Components/Dashboard/PasswordSettings";
import EmailSettings from "./Components/Dashboard/EmailSettings";
import VerificationSettings from "./Components/Dashboard/VerificationSettings";
import BillingSettings from "./Components/Dashboard/BillingSettings";
import PlanSettings from "./Components/Dashboard/PlanSettings";
import HeartbeatLoader from "./Components/Dashboard/HeartbeatLoader";
import { LoaderProvider } from "./Components/Dashboard/LoaderContext";
import LandingPage from "./Landing_Page/LandingPage";
import RoleSelection from "./Auth/RoleSelection";
import LoggedIn from "./Auth/LoggedIn";
import Logout from "./Auth/Logout";
import CreateProject from "./Components/Dashboard/CreateProject";



 

function App() {
  return (
    <Router>
    <Routes>
   
   {/* Landing Page  */}
        <Route path="/" element={<LandingPage />} />

       {/* Auth Pages */}
        <Route path="/login" element= {<Login />} />
        <Route path="/register" element= {<Register />} />
        <Route path="/role-selection" element= {<RoleSelection />} />
        <Route path="loggedin" element={<LoggedIn />} />
        <Route path="/logout" element={<Logout />} />

         {/*Dashboard Pages  */}

         <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/artisans" element= {<Artisans />} />
        <Route path="/create-service" element= {<CreateService />} />
        <Route path="/create-project" element={<CreateService />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings-password" element={<Settings />} />
        <Route path="/settings-email" element={<Settings />} />
        <Route path="/settings-verification" element={<Settings />} />
        <Route path="/settings-billing" element={<Settings />} />
        <Route path="/settings-plan" element={<Settings />} />
        <Route path="/book-service" element={<BookService />} />
       
      <Route path="*" element={<NotFound/>} /> {/* Catch-all route */}
    </Routes>
  </Router>
  
    
  );
}

export default App;
