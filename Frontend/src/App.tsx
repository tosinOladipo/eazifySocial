import { Route, Routes } from "react-router-dom";
import AppContainer from "./components/global/AppContainer";
import SignInPage from "./pages/auth/SignInPage";
import SignUpPage from "./pages/auth/SignUpPage";
import Dashboard from "./pages/dashboard/DashboardPage";
import AuthContainer from "./components/global/AuthContainer";
import BrandPage from "./pages/brand/brandPage";
import PrivateRoute from "./components/global/privateRoute";
import VerifyEmailRequestPage from "./pages/auth/VerifyEmailRequestPage";
import ProjectPage from "./pages/projects/ProjectPage";
import ContentPage from "./pages/projects/content/contentPage";
import PillarPage from "./pages/projects/content/pillars/pillarPage";
import CreateBrandPage from "./pages/brand/createBrandPage";
import BrandListPage from "./pages/brand/brandListPage";
import CreateBrandManually from "./pages/brand/createBrandManually";
import BrandInformation from "./pages/brand/brandInformation";
import BrandKitPage from "./pages/brand/brandKitPage";
import CreatePillarPage from "./pages/projects/content/pillars/createPillarPage";
import GeneratedPillarPage from "./pages/projects/content/pillars/generatedPillarPage";
import CreatePillarManuallyPage from "./pages/projects/content/pillars/createPillarManuallyPage";
import CalendarPage from "./pages/projects/content/calendar/calendarPage";
import CreateCalendarPage from "./pages/projects/content/calendar/createCalendarPage";
import CalendarDetailsForm from "./components/calendar/calendarDetailsForm";
import CalendarPillarPage from "./pages/projects/content/calendar/calendarPillarPage";
import CalendarGeneratedPage from "./pages/projects/content/calendar/calendarGeneratedPage";

function App() {
  return (
    <Routes>
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<AppContainer />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route element={<BrandPage />}>
            <Route path="brands" element={<BrandListPage />} />
            <Route path="brands/create-brand" element={<CreateBrandPage />} />
            <Route
              path="brands/create-brand-manually"
              element={<CreateBrandManually />}
            />
            <Route path="brands/info" element={<BrandInformation />} />
            <Route path="brands/kits" element={<BrandKitPage />} />
          </Route>

          <Route element={<PillarPage />}>
            <Route
              path="projects/content/pillars"
              element={<CreatePillarPage />}
            />
            <Route
              path="projects/content/pillars/generated"
              element={<GeneratedPillarPage />}
            />
            <Route
              path="projects/content/pillars/manually"
              element={<CreatePillarManuallyPage />}
            />
          </Route>

          <Route element={<CalendarPage />}>
            <Route
              path="projects/content/calendar"
              element={<CreateCalendarPage />}
            />
            <Route
              path="projects/content/calendar/create"
              element={<CalendarDetailsForm />}
            />
            <Route
              path="projects/content/calendar/pillars"
              element={<CalendarPillarPage />}
            />
            <Route
              path="projects/content/calendar/generated"
              element={<CalendarGeneratedPage />}
            />
          </Route>

          <Route path="projects" element={<ProjectPage />} />
          <Route path="projects/content" element={<ContentPage />} />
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
