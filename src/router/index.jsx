import { Routes, Route } from "react-router-dom";

// Guards
import ProtectedRoute from "./ProtectedRoute";

// Layouts
// import PublicLayout from "@/layouts/PublicLayout";
import StudentLayout from "@/layouts/StudentLayout";
import LearnLayout from "@/layouts/LearnLayout";


// Public pages
import LandingPage from "@/pages/public/LandingPage";
import Auth from "@/pages/public/Auth";
import ForgotPassword from "@/pages/public/ForgotPassword";
import NotFound from "@/pages/public/NotFound";
import Help from "@/pages/public/Help";
import Contact from "@/pages/public/Contact";
import Teach from "@/pages/public/Teach";
import Terms from "@/pages/public/Terms";
import Privacy from "@/pages/public/Privacy";
import Cookies from "@/pages/public/Cookies";
import Verify from "@/pages/public/Verify";
import  About  from "@/pages/public/About";

// Student pages
import Home from "@/pages/Home/Home";
import Explore from "@/pages/Home/Explore";
import CourseDetail from "@/pages/Home/CourseDetail";
import MyLearning from "@/pages/Home/MyLearning";
import Wishlist from "@/pages/Home/Wishlist";
import Notifications from "@/pages/Home/Notifications";
import Profile from "@/pages/Home/Profile";
import Settings from "@/pages/Home/Settings";
import Cart from "@/pages/Home/Cart";
import Checkout from "@/pages/Home/Checkout";

// Learn pages
import LearnEnvironment from "@/pages/learn/LearnEnvironment";
// import CertificateView from "@/pages/learn/CertificateView";

export default function AppRouter() {
  return (
    <Routes>
      {/* ---------- PUBLIC ---------- */}
      {/* <Route element={<PublicLayout />}> */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/help" element={<Help />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/teach" element={<Teach />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/about" element={<About />} />
      {/* </Route> */}

      
      {/* ---------- STUDENT ---------- */}
<Route
  element={
    <ProtectedRoute role="STUDENT">
      <StudentLayout />
    </ProtectedRoute>
  }
>
  <Route path="/home" element={<Home />} />
  <Route path="/explore" element={<Explore />} />
  <Route path="/courses/:courseId" element={<CourseDetail />} />
  <Route path="/my-learning" element={<MyLearning />} />
  <Route path="/wishlist" element={<Wishlist />} />
  <Route path="/notifications" element={<Notifications />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/settings" element={<Settings />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
</Route>

      {/* ---------- LEARN ---------- */}
      <Route
  element={
    <ProtectedRoute role="STUDENT">
      <LearnLayout />
    </ProtectedRoute>
  }
>
  <Route path="/learn/:courseId" element={<LearnEnvironment />} />
</Route>


      {/* ---------- FALLBACK ---------- */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}