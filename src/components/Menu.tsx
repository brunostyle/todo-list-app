import { today, getLocalTimeZone } from "@internationalized/date";
import { CustomButtonIcon } from "@components";
import { IoMoon, IoSunny } from "@icons";
import { Between, SectionSubTitle, SectionTitle } from "@styles";
import { useTheme } from "@state";
import { Button, Calendar, Popover, PopoverContent, PopoverTrigger } from "@heroui/react";
import { IoCalendarNumberOutline } from "react-icons/io5";

export const Menu = () => {
    const { theme, changeTheme } = useTheme();

    return (
        <>
            <Between>
                <Popover backdrop="opaque">
                    <PopoverTrigger>
                        <Button isIconOnly size="sm" variant="flat"><IoCalendarNumberOutline /></Button>
                    </PopoverTrigger>
                    <PopoverContent>
                        <Calendar aria-label="Calendar" color="success" value={today(getLocalTimeZone())} className="bg-transparent" />
                    </PopoverContent>
                </Popover>
                <CustomButtonIcon variant="flat" onPress={changeTheme}>
                    {theme === 'dark' ? <IoSunny /> : <IoMoon />}
                </CustomButtonIcon>
            </Between>
            <SectionTitle>Lista de Tareas</SectionTitle>
            <SectionSubTitle>Manten tus tareas organizadas y consigue hacerlas</SectionSubTitle>
        </>
    )
}