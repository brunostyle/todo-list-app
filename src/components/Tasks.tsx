import { Card, CardBody, CardHeader, Checkbox, Image } from "@heroui/react"
import { Between, Flex, Gap, HiddenTitle, Title } from "@styles"
import { CustomButtonIcon } from "@components"
import { IoTrashOutline } from "@icons"
import { useTasks } from "@state"

export const Tasks = () => {
    const { tasks, toggleTask, removeTask } = useTasks();
    return (
        <Card>
            <CardHeader>
                <Title>Tareas</Title>
            </CardHeader>
            <CardBody>
                <Gap>
                    {tasks.length === 0 ?
                        <Image disableSkeleton src="nothing.svg" width="150px" height="150px" alt="No hay tareas" className="mx-auto" />
                        :
                        tasks.map(({ id, title, completed }) => (
                            <Between key={id}>
                                <Card isPressable isHoverable onPress={() => toggleTask(id)} className="w-full">
                                    <CardBody>
                                        <Flex>
                                            <Checkbox color="success" isSelected={completed} />
                                            <HiddenTitle>{title}</HiddenTitle>
                                        </Flex>
                                    </CardBody>
                                </Card>
                                <CustomButtonIcon onPress={() => removeTask(id)}><IoTrashOutline /></CustomButtonIcon>
                            </Between>
                        ))}
                </Gap>
            </CardBody>
        </Card>

    )
}