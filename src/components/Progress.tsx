import { Card, CardBody, CardHeader, Progress as ProgressHero } from "@heroui/react"
import { useTasks } from "@state";
import { Title } from "@styles"

export const Progress = () => {
    const { tasks } = useTasks();
    const tasksCompleted = tasks.filter(task => task.completed).length;
    const tasksTotal = tasks.length;
    const percentage = (tasksCompleted / tasksTotal) * 100;
    return (
        <Card>
            <CardHeader>
                <Title>Progreso</Title>
            </CardHeader>
            <CardBody>
                <ProgressHero
                    aria-label="Progress..."
                    size="sm"
                    color="success"
                    showValueLabel={true}
                    value={percentage}
                    label={`${tasksCompleted} de ${tasksTotal} completadas`}
                />
            </CardBody>
        </Card>
    )
}