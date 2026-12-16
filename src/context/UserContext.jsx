import { createContext, useContext, useEffect, useState } from "react";

const DEFAULT_DESCRIPTION = "айти студент в колледже академия TOP";

const UserContext = createContext();

export function UserProvider({ children }) {
    const [userName, setUserName] = useState(() => {
        return localStorage.getItem("userName") || "Kirill";
    });

    const [nickname, setNickname] = useState(() => {
        return localStorage.getItem("nickname") || "nickname";
    });

    const [description, setDescription] = useState(() => {
        return localStorage.getItem("description") || DEFAULT_DESCRIPTION;
    });

    const [avatar, setAvatar] = useState(() => {
        return localStorage.getItem("avatar") || "";
    });

    useEffect(() => {
        try {
            localStorage.setItem("userName", userName);
        } catch (error) {
            console.error("Не удалось сохранить имя", error);
        }
    }, [userName]);

    useEffect(() => {
        try {
            localStorage.setItem("nickname", nickname);
        } catch (error) {
            console.error("Не удалось сохранить никнейм", error);
        }
    }, [nickname]);

    useEffect(() => {
        try {
            localStorage.setItem("description", description);
        } catch (error) {
            console.error("Не удалось сохранить описание", error);
        }
    }, [description]);

    useEffect(() => {
        try {
            if (avatar) {
                localStorage.setItem("avatar", avatar);
            } else {
                localStorage.removeItem("avatar");
            }
        } catch (error) {
            console.error("Не удалось сохранить аватарку", error);
        }
    }, [avatar]);

    return (
        <UserContext.Provider
            value={{
                userName,
                setUserName,
                nickname,
                setNickname,
                description,
                setDescription,
                avatar,
                setAvatar,
            }}
        >
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === null) {
        throw new Error("useUser должен использоваться в UserProvider");
    }
    return context;
}