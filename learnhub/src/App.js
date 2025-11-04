import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import HeroSection from "./components/HeroSection";
import CoursesSection from "./components/CoursesSection";
import Footer from "./components/Footer";
import AiEnroll from "./components/AiEnroll";
import CcnEnroll from "./components/CcnEnroll";
import CcnLearn from "./components/CcnLearn";
import CloudEnroll from "./components/CloudEnroll";
import CyberEnroll from "./components/CyberEnroll";
import CyberLearn from "./components/CyberLearn";
import DataScienceEnroll from "./components/DataScienceEnroll";
import DatabaseEnroll from "./components/DatabaseEnroll";
import DataStructureEnroll from "./components/DataStructureEnroll";
import ProgrammingEnroll from "./components/ProgrammingEnroll";
import Workshops from "./components/workshops";
import Login from "./components/Login";
import WebDevelopmentCourse from "./components/webenroll";
import WebDevLearn from "./components/WebDevLearn";
import AILearn from "./components/AILearn";
import DataScienceRegistration from "./components/DataScienceRegistration";
import WebDevelopmentRegistration from "./components/WebDevelopmentRegistration";
import CybersecurityRegistration from "./components/CybersecurityRegistration";
import RegistrationSuccess from "./components/RegistrationSuccess";
import Payments from "./components/payments";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/index"
          element={
            <>
              <Navbar />
              <HeroSection />
              <CoursesSection />
              <Footer />
            </>
          }
        />
        <Route path="/ai-enroll" element={<AiEnroll />} />
        <Route path="/ai-learn" element={<AILearn />} />
        <Route path="/ccn-enroll" element={<CcnEnroll />} />
        <Route path="/ccn-learn" element={<CcnLearn />} />
        <Route path="/cloud-enroll" element={<CloudEnroll />} />
        <Route path="/cyber-enroll" element={<CyberEnroll />} />
        <Route path="/cyber-learn" element={<CyberLearn />} />
        <Route path="/data-enroll" element={<DataScienceEnroll />} />
        <Route path="/db-enroll" element={<DatabaseEnroll />} />
        <Route path="/ds-enroll" element={<DataStructureEnroll />} />
        <Route path="/program-enroll" element={<ProgrammingEnroll />} />
        <Route path="/workshops" element={<Workshops />} />
        <Route path="/web-enroll" element={<WebDevelopmentCourse />} />
        <Route path="/web-learn" element={<WebDevLearn />} />
        <Route path="/data-reg" element={<DataScienceRegistration />} />
        <Route path="/web-reg" element={<WebDevelopmentRegistration />} />
        <Route path="/cyber-reg" element={<CybersecurityRegistration />} />
        <Route path="/reg-success" element={<RegistrationSuccess />} />
        <Route path="/payment" element={<Payments />} />
      </Routes>
    </div>
  );
}

export default App;
