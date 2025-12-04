import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import "./App.css";
import { logoTrail } from "../src/assets/logoTrail";

import Projects from "./pages/Projects";
import Home from "./pages/Home";
import Opening from "./pages/Opening";
import About from "./pages/About";
import logo from "../src/assets/logo-drawn.png";

import { AppContainer } from "./components/AppContainer";
import ProjectPage from "./components/ProjectPage";

function App() {
  useEffect(() => {
    const trail = logoTrail({
      logo: logo,
      size: 24,
      gap: 2,
    });

    return () => trail.destroy();
  }, []);

  return (
    <>
      <MantineProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/opening" replace />} />
            <Route path="/opening" element={<Opening />} />
            <Route
              path="/home"
              element={
                <AppContainer>
                  <Home />
                </AppContainer>
              }
            />
            <Route
              path="/projects"
              element={
                <AppContainer>
                  <Projects />
                </AppContainer>
              }
            />

            <Route
              path="/about"
              element={
                <AppContainer>
                  <About />
                </AppContainer>
              }
            />
            <Route
              path="/projects/:id"
              element={
                <AppContainer>
                  <ProjectPage />
                </AppContainer>
              }
            />
          </Routes>
        </Router>
      </MantineProvider>
    </>
  );
}

export default App;
