import { useRef, useState } from "react";
import useUserProfile from "../hooks/useUserProfile";

const DESCRIPTION_LIMIT = 200;

function Settings() {
    const {
        userName,
        nickname,
        description,
        updateName,
        updateNickname,
        updateDescription,
        avatar,
        setAvatar,
        removeAvatar,
    } = useUserProfile();

    const [error, setError] = useState("");
    const fileInputRef = useRef();

    function handlerAvatarChange(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Выберите файл изображения");
            event.target.value = "";
            return;
        }

        if (file.size > 1024 * 1024) {
            setError("Размер изображения не должен превышать 1МБ");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setAvatar(reader.result);
            setError("");
        };
        reader.onerror = () => {
            setError("Не удалось прочитать изображение");
        };
        reader.readAsDataURL(file);
    }

    return (
        <section className="page">
            <h1>Настройки</h1>

            <p className="settings-intro">
                Здесь вы можете настроить свой профиль: имя, никнейм, описание
                и аватарку. Все изменения сохраняются автоматически и сразу
                отображаются в вашем профиле.
            </p>

            <div className="settings-avatar">
                {avatar ? (
                    <img
                        src={avatar}
                        alt="Аватар"
                        className="avatar-preview"
                    />
                ) : (
                    <div className="avatar-placeholder">
                        {userName.charAt(0).toUpperCase() || "?"}
                    </div>
                )}
                <div className="avatar-controls">
                    <h2>Фото профиля</h2>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlerAvatarChange}
                    />
                    <p>Изображение до 1МБ</p>
                    {avatar && (
                        <button type="button" onClick={removeAvatar}>
                            Удалить фотографию
                        </button>
                    )}
                </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="settings-field">
                <label htmlFor="userName">Имя пользователя:</label>
                <input
                    id="userName"
                    type="text"
                    value={userName}
                    onChange={(event) => updateName(event.target.value)}
                />
            </div>

            <div className="settings-field">
                <label htmlFor="nickname">Никнейм:</label>
                <input
                    id="nickname"
                    type="text"
                    value={nickname}
                    placeholder="nickname"
                    onChange={(event) => updateNickname(event.target.value)}
                />
            </div>

            <div className="settings-field">
                <div className="post-form-label-row">
                    <label htmlFor="description">О себе:</label>
                    <span className="char-counter">
                        {description.length} / {DESCRIPTION_LIMIT}
                    </span>
                </div>
                <textarea
                    id="description"
                    className="settings-textarea"
                    value={description}
                    placeholder="Расскажите о себе..."
                    rows={3}
                    maxLength={DESCRIPTION_LIMIT}
                    onChange={(event) =>
                        updateDescription(event.target.value)
                    }
                />
            </div>
        </section>
    );
}

export default Settings;