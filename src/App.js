import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Layout from "./components/layout/layout";
import AuthPage from "./page/AuthPage";
import AboutUs from "./page/AboutUs/AboutUs";
import ChangePassword from "./pageUserDropdown/ChangePassword";
import Profile from "./pageUserDropdown/Profile";
import PersonalInfo from "./page/AboutUs/PersonalInfo";
import Skills from "./page/AboutUs/Skills";
import Certificates from "./page/AboutUs/Certificates";
import Contracts from "./page/AboutUs/Contracts";
import TopUpPage from "./page/AboutUs/TopUpPage"; // <-- THÊM IMPORT NÀY
// import AboutUsTabs from "./page/AboutUs/AboutUsTabs";

function App() {
    const location = useLocation()
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/AuthPage" element={<AuthPage />}></Route>
                <Route path="/" element={<Layout />}> 
                    <Route index element={<PersonalInfo />} />
                    <Route path="/AboutUs" element={<AboutUs />} />
                    <Route path="/AboutUs/PersonalInfo" element={<PersonalInfo />} />
                    <Route path="/AboutUs/Skills" element={<Skills />} />
                    <Route path="/AboutUs/Certificates" element={<Certificates />} />
                    <Route path="/AboutUs/Contracts" element={<Contracts />} />
                    <Route path="/AboutUs/TopUp" element={<TopUpPage />} /> {/* <-- THÊM ROUTE NÀY */}
                    {/* <Route path="/AboutUs/Tabs" element={<AboutUsTabs />} /> */}
                    <Route path="/User/ChangePassword" element={<ChangePassword />} />
                    <Route path="/User/Profile" element={<Profile />} />
                </Route>
            </Routes>
        </AnimatePresence>
    ); 
}

export default App;