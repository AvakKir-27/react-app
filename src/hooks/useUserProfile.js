import { useUser } from "../context/UserContext";

function useUserProfile() {
    const {
        userName,
        setUserName,
        nickname,
        setNickname,
        description,
        setDescription,
        avatar,
        setAvatar,
    } = useUser();

    function updateName(newName) {
        setUserName(newName);
    }

    function updateNickname(newNick) {
        setNickname(newNick.replace(/^@/, ""));
    }

    function updateDescription(newDescription) {
        setDescription(newDescription);
    }

    function removeAvatar() {
        setAvatar("");
    }

    return {
        userName,
        nickname,
        description,
        avatar,
        updateName,
        updateNickname,
        updateDescription,
        setAvatar,
        removeAvatar,
    };
}

export default useUserProfile;