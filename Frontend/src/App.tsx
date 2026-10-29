import { Route, Routes } from "react-router-dom";
import AppContainer from "./components/global/AppContainer";
import SignInPage from "./pages/auth/SignInPage";
import SignUpPage from "./pages/auth/SignUpPage";
import Dashboard from "./pages/dashboard/DashboardPage";
import AuthContainer from "./components/global/AuthContainer";
import BrandPage from "./pages/brand/brandPage";
import PrivateRoute from "./components/global/privateRoute";
import VerifyEmailRequestPage from "./pages/auth/VerifyEmailRequestPage";

function App() {
  return (
    <Routes>
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<AppContainer />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="brands" element={<BrandPage />} />
        </Route>
      </Route>

      <Route path="/auth" element={<AuthContainer />}>
        <Route path="sign-in" element={<SignInPage />} />
        <Route path="sign-up" element={<SignUpPage />} />
        <Route
          path="verify-email-request"
          element={<VerifyEmailRequestPage />}
        />
      </Route>

      <Route path="*" element={<h1>404 Page Not Found</h1>} />
    </Routes>
  );
}

export default App;
