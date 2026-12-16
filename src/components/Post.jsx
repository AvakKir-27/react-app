import { useState } from "react";
import Actions from "./Actions";

function Post({
    id,
    author,
    title,
    text,
    image,
    createdAt,
    editedAt,
    likes = 0,
    reposts = 0,
    likedByMe = false,
    repostedByMe = false,
    onToggleLike,
    onToggleRepost,
    onDelete,
    onEdit,
    preview = false,
}) {
    const [editing, setEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(title);
    const [editText, setEditText] = useState(text);

    const formattedDate = createdAt
        ? new Date(createdAt).toLocaleString("ru-RU", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
          })
        : null;

    function startEdit() {
        setEditTitle(title);
        setEditText(text);
        setEditing(true);
    }

    function cancelEdit() {
        setEditing(false);
    }

    function saveEdit() {
        if (!editTitle.trim() || !editText.trim()) return;
        onEdit(id, {
            title: editTitle.trim(),
            text: editText.trim(),
        });
        setEditing(false);
    }

    return (
        <article className="post">
            {editing ? (
                <div className="post-edit">
                    <input
                        className="post-edit-input"
                        type="text"
                        value={editTitle}
                        maxLength={80}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Заголовок"
                    />
                    <textarea
                        className="post-edit-textarea"
                        value={editText}
                        maxLength={500}
                        onChange={(e) => setEditText(e.target.value)}
                        placeholder="Текст поста"
                    />
                    <div className="post-edit-actions">
                        <button
                            className="post-edit-save"
                            onClick={saveEdit}
                            disabled={!editTitle.trim() || !editText.trim()}
                        >
                            Сохранить
                        </button>
                        <button
                            className="post-edit-cancel"
                            onClick={cancelEdit}
                        >
                            Отмена
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <h2>{title}</h2>
                    {image && (
                        <img className="post-image" src={image} alt="" />
                    )}
                    <p className="post-text">{text}</p>
                </>
            )}

            <p className="post-author">
                Автор: {author}
                {formattedDate && <> · {formattedDate}</>}
                {editedAt && <> · изменено</>}
            </p>

            {!preview && (
                <Actions
                    likes={likes}
                    reposts={reposts}
                    likedByMe={likedByMe}
                    repostedByMe={repostedByMe}
                    onToggleLike={onToggleLike}
                    onToggleRepost={onToggleRepost}
                />
            )}

            {!preview && (onEdit || onDelete) && !editing && (
                <div className="post-controls">
                    {onEdit && (
                        <button className="edit-button" onClick={startEdit}>
                            Редактировать
                        </button>
                    )}
                    {onDelete && (
                        <button
                            className="delete-button"
                            onClick={() => onDelete(id)}
                        >
                            Удалить
                        </button>
                    )}
                </div>
            )}
        </article>
    );
}

export default Post;