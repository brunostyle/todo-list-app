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
        if (value?.trim().length! <= 1) return;
        addTask(value?.trim()!);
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
                            autoFocus
                            size="sm"
                            variant="bordered"
                            color="success"
                            autoComplete="off"
                            placeholder="Escribe algo para no olvidarlo"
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