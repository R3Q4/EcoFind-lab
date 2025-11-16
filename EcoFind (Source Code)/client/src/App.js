import React from "react";
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'

import './App.css';

import Signin from './pages/auth/signin'
import Signup from './pages/auth/signup'
import Home from './pages/information/home'
import About from './pages/information/about'
import Chatbot from './pages/chatbot/chatbot'
import Enquiry from './pages/feedbackEnquiry/feedbackEnquiry'
import Find from './pages/datasets/find'
import SFind from './pages/Sfind'
import Profile from './pages/profile/profile'
import ViewEnquiry from './pages/feedbackEnquiry/viewEnquiry'
import Nearest from './pages/datasets/nearest'
import Share from './pages/share/share'
import FAQ from './pages/feedbackEnquiry/faq'
import Redirect from './pages/auth/redirect'
import Forget from './pages/auth/forgetpass'
import Reset from './pages/auth/reset'
import DeleteAccount from './pages/auth/deleteaccount'
import Logout from './pages/auth/logout'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />}/>
        <Route path="/home" element={<Home />}/>
        <Route path="/find" element={<Find />}/>

        <Route path="/signup" element={<Signup />}/>
        <Route path="/signin" element={<Signin />}/>
        <Route path="/redirect" element={<Redirect />}/>
        <Route path="/forgetpass" element={<Forget />}/>
        <Route path="/reset" element={<Reset />}/>


        <Route path="/chatbot" element={<Chatbot />}/>
        <Route path="/enquiry" element={<Enquiry />}/>
        <Route path="/viewEnquiry" element={<ViewEnquiry />}/>
        <Route path="/faq" element={<FAQ />}/>


        <Route path="/about" element={<About />}/>
        <Route path="/find" element={<Find />}/>
        <Route path="/Sfind" element={<SFind />}/>
        <Route path="/nearest" element={<Nearest />}/>

        <Route path="/share" element={<Share />}/>


        <Route path="/profile" element={<Profile />}/>
        <Route path="/deleteAccount" element={<DeleteAccount />} />


        <Route path="/logout" element={<Logout />} />



      </Routes>
    </Router>
  );
}

export default App;
