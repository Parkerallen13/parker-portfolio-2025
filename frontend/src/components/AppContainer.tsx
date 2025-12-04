import { AppShell, Group, Stack, Button, Image } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo-adjusted2.png";
import "../App.css";
import DotCircleToggle from "../components/DotCircleToggle";

interface AppContainerProps {
  children: ReactNode;
}

export function AppContainer({ children }: AppContainerProps) {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);

  const navigate = useNavigate();

  return (
    <AppShell className="shell-container" padding="md" header={{ height: "auto" }}>
      {/* Header just for logo */}
      <AppShell.Header>
        <Group
          h="100%"
          px="md"
          justify="space-between"
          style={{ width: "100%" }}
        >
          <div className="header-with-arrow">
            <Image
              className="logo"
              src={Logo}
              onClick={() => navigate("/opening")}
            />

            {/* Arrow ALWAYS visible */}
            <button className="circle-back-button" onClick={() => navigate(-1)}>
              <span className="arrow">‹</span>
            </button>
          </div>
        </Group>
      </AppShell.Header>

      {/* 🔹 Floating nav overlay */}
      <div className="floating-nav">
        <div className="burger-and-buttons">
          <Group hiddenFrom="sm">
            <DotCircleToggle opened={mobileOpened} onClick={toggleMobile} />
          </Group>
          <Group visibleFrom="sm">
            <DotCircleToggle opened={desktopOpened} onClick={toggleDesktop} />
          </Group>

          {(mobileOpened || desktopOpened) && (
            <Stack className="page-buttons">
              <Button
                className="page-button cascade-item"
                onClick={() => window.location.assign("/home#about")}
              >
                about
              </Button>
              <Button
                className="page-button cascade-item"
                onClick={() => window.location.assign("/home#projects")}
              >
                projects
              </Button>
              <Button
                className="page-button cascade-item"
                onClick={() => window.location.assign("/home#artwork")}
              >
                artwork
              </Button>
            </Stack>
          )}
        </div>
      </div>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
