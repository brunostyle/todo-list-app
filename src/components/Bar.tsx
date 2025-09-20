import { Card, CardBody, CardHeader, Form, Input } from "@heroui/react"
import { CustomButtonIcon } from "@components"
import { IoAddOutline } from "@icons"
import { Between, Title } from "@styles"
import { useState, type ChangeEvent, type FormEvent } from "react"
import { useTasks } from "@state"

export const Bar = () => {
    const [value, setValue] = useState<string>();
    const { addTask } = useTasks();

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        addTask(value!);
        setValue('');
    }

    return (
        <Card>
            <CardHeader>
                <Title>Nueva tarea</Title>
            </CardHeader>
            <CardBody>
                <Form onSubmit={handleSubmit}>
                    <Between>
                        <Input
                            size="sm"
                            variant="bordered"
                            autoComplete="off"
                            autoFocus
                            label="Escribe una tarea"
                            value={value}
                            onChange={handleChange}
                        />
                        <CustomButtonIcon type="submit" variant="flat"><IoAddOutline /></CustomButtonIcon>
                    </Between>
                </Form>
            </CardBody>
        </Card>
    )
}