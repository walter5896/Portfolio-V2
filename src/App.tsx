import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
  matchPath,
} from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";

import Navbar from "./components/layout/Navbar";
import RouteLoading from "./components/layout/RouteLoading";
import RouteCanonical from "./components/layout/RouteCanonical";
import { projects } from "./data/projects";

import Home from "./pages/Home";
// Keep the landing page eager; load other routes only when requested.
const Projects = lazy(() => import("./pages/Projects"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

const Earthmark = lazy(() => import("./pages/case-studies/Earthmark"));
const WeatherApp = lazy(() => import("./pages/case-studies/WeatherApp"));
const PivotPointAI = lazy(() => import("./pages/case-studies/PivotPointAI"));
const CelestialComics = lazy(() => import("./pages/case-studies/CelestialComics"));
const VerifiedSnapshotRecovery = lazy(() => import("./pages/case-studies/VerifiedSnapshotRecovery"));
const ClubAbility = lazy(() => import("./pages/case-studies/ClubAbility"));
const InfernalArena = lazy(() => import("./pages/case-studies/InfernalArena"));
const WhitestoneDistribution = lazy(() => import("./pages/case-studies/WhitestoneDistribution"));
const LocalizedAIInfrastructure = lazy(() => import("./pages/case-studies/LocalizedAIInfrastructure"));
const AIAcademicWorkspace = lazy(() => import("./pages/case-studies/AIAcademicWorkspace"));

// Celestial Comics chapters have their own nested Suspense boundary.
const Overview = lazy(() => import("./components/celestial-comics/Overview"));
const Architecture = lazy(() => import("./components/celestial-comics/Architecture"));
const Improvements = lazy(() => import("./components/celestial-comics/Improvements"));
const Challenges = lazy(() => import("./components/celestial-comics/Challenges"));
const TechStack = lazy(() => import("./components/celestial-comics/TechStack"));
const Handoff = lazy(() => import("./components/celestial-comics/Client Handoff"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppLayout() {
  const location = useLocation();

  const hideGlobalNavbar = projects.some(project =>
    matchPath({ path: project.path, end: false }, location.pathname)
  );

  return (
    <>
      <ScrollToTop />
      <RouteCanonical />

      {!hideGlobalNavbar && <Navbar />}

      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/projects/verified-snapshot-recovery" element={<VerifiedSnapshotRecovery />} />
          <Route path="/projects/club-ability" element={<ClubAbility />} />
          <Route path="/projects/infernal-arena" element={<InfernalArena />} />
          <Route path="/projects/whitestone-distribution" element={<WhitestoneDistribution />} />
          <Route path="/projects/localized-ai-infrastructure" element={<LocalizedAIInfrastructure />} />
          <Route path="/projects/ai-academic-workspace" element={<AIAcademicWorkspace />} />
          <Route path="/projects/earthmark" element={<Earthmark />} />
          <Route path="/projects/weather-app" element={<WeatherApp />} />
          <Route path="/projects/pivot-point-ai" element={<PivotPointAI />} />

          <Route path="/projects/celestial-comics" element={<CelestialComics />}>
            <Route index element={<Overview />} />
            <Route path="architecture" element={<Architecture />} />
            <Route path="tech-stack" element={<TechStack />} />
            <Route path="improvements" element={<Improvements />} />
            <Route path="challenges" element={<Challenges />} />
            <Route path="handoff" element={<Handoff />} />
            <Route
              path="*"
              element={<Navigate to="/projects/celestial-comics" replace />}
            />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
