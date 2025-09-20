import { Bar, Menu, Progress, Tasks } from "@components";
import { HeroUIProvider } from "@heroui/react";
import { useTheme, useTasks } from "@state";
import { Container, Gap } from "@styles";

export const App = () => {
  const { theme } = useTheme();
  const { tasks } = useTasks();
  return (
    <HeroUIProvider locale="es-ES" className={`${theme} bg-background text-foreground`}>
      <Container>
        <Menu />
        <Gap>
          <Bar />
          {tasks.length !== 0 && <Progress />}
          <Tasks />
        </Gap>
      </Container>
    </HeroUIProvider>
  )
}