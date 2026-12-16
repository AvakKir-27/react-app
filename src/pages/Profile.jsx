import { useEffect, useState } from "react";
import ProfileCard from "../components/ProfileCard";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

const TITLE_LIMIT = 80;
const TEXT_LIMIT = 500;

function Profile() {
    const { userName } = useUser();
    const { posts, setPosts, toggleLike, toggleRepost, editPost } = usePosts();

    // восстановление черновика
    const [initialDraft] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("postDraft")) || {};
        } catch {
            return {};
        }
    });

    const [title, setTitle] = useState(initialDraft.title || "");
    const [text, setText] = useState(initialDraft.text || "");
    const [image, setImage] = useState(initialDraft.image || "");
    const [error, setError] = useState("");
    const [showPreview, setShowPreview] = useState(false);

    // автосохранение черновика
    useEffect(() => {
        if (title || text || image) {
            localStorage.setItem(
                "postDraft",
                JSON.stringify({ title, text, image })
            );
        } else {
            localStorage.removeItem("postDraft");
        }
    }, [title, text, image]);

    const isFormEmpty = !title.trim() || !text.trim();
    const hasDraft = Boolean(title || text || image);

    function addPost(event) {
        event.preventDefault();
        if (!title.trim() || !text.trim()) {
            setError("Заполните заголовок и текст поста");
            return;
        }

        const newPost = {
            id: Date.now(),
            title: title.trim(),
            text: text.trim(),
            image: image || "",
            author: userName,
            createdAt: Date.now(),
            editedAt: null,
            likes: 0,
            reposts: 0,
            likedByMe: false,
            repostedByMe: false,
        };

        setPosts([...posts, newPost]);
        setTitle("");
        setText("");
        setImage("");
        setError("");
        setShowPreview(false);
    }

    function handleImageChange(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Можно прикрепить только изображение");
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
            setImage(reader.result);
            setError("");
        };
        reader.onerror = () => setError("Не удалось прочитать изображение");
        reader.readAsDataURL(file);
        event.target.value = "";
    }

    function deletePost(id) {
        setPosts(posts.filter((post) => post.id !== id));
    }

    function deletePosts() {
        setPosts(posts.filter((post) => post.id < 0));
    }

    return (
        <section>
            <h1>Профиль</h1>
            <ProfileCard />
            <div className="feed">
                <h2>Мои публикации</h2>
                <p>Всего публикаций: {posts.length}</p>

                <form className="post-form" onSubmit={addPost}>
                    <div className="post-form-head">
                        <h3 className="post-form-title">Новый пост</h3>
                        {hasDraft && (
                            <span className="draft-hint">
                                Черновик сохранён
                            </span>
                        )}
                    </div>

                    {error && <p className="form-error">{error}</p>}

                    <div className="post-form-field">
                        <div className="post-form-label-row">
                            <label htmlFor="post-title">Заголовок</label>
                            <span className="char-counter">
                                {title.length} / {TITLE_LIMIT}
                            </span>
                        </div>
                        <input
                            id="post-title"
                            type="text"
                            placeholder="О чём пост?"
                            value={title}
                            maxLength={TITLE_LIMIT}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                    </div>

                    <div className="post-form-field">
                        <div className="post-form-label-row">
                            <label htmlFor="post-textarea">Текст</label>
                            <span className="char-counter">
                                {text.length} / {TEXT_LIMIT}
                            </span>
                        </div>
                        <textarea
                            id="post-textarea"
                            placeholder="Поделись мыслями..."
                            rows={4}
                            value={text}
                            maxLength={TEXT_LIMIT}
                            onChange={(event) => setText(event.target.value)}
                        ></textarea>
                    </div>

                    <div className="post-form-field">
                        <div className="post-form-label-row">
                            <label htmlFor="post-image">Картинка</label>
                            {image && (
                                <button
                                    type="button"
                                    className="link-button"
                                    onClick={() => setImage("")}
                                >
                                    Убрать
                                </button>
                            )}
                        </div>
                        <input
                            id="post-image"
                            type="file"
                            accept="image/*"
                            className="image-input"
                            onChange={handleImageChange}
                        />
                        {image && (
                            <img
                                src={image}
                                alt="Предпросмотр"
                                className="image-preview"
                            />
                        )}
                    </div>

                    <div className="post-form-footer">
                        <button type="submit" disabled={isFormEmpty}>
                            Опубликовать
                        </button>
                        <button
                            type="button"
                            className="preview-toggle"
                            onClick={() => setShowPreview((v) => !v)}
                            disabled={isFormEmpty}
                        >
                            {showPreview
                                ? "Скрыть предпросмотр"
                                : "Предпросмотр"}
                        </button>
                        {posts.length > 0 && (
                            <button
                                type="button"
                                className="deleteAll-button"
                                onClick={deletePosts}
                            >
                                Очистить все посты
                            </button>
                        )}
                    </div>
                </form>

                {showPreview && !isFormEmpty && (
                    <div className="preview-box">
                        <span className="preview-label">Предпросмотр</span>
                        <Post
                            author={userName}
                            title={title}
                            text={text}
                            image={image}
                            createdAt={Date.now()}
                            preview
                        />
                    </div>
                )}

                {posts.length > 0 ? (
                    posts.map((post) => (
                        <Post
                            key={post.id}
                            id={post.id}
                            author={post.author}
                            title={post.title}
                            text={post.text}
                            image={post.image}
                            createdAt={post.createdAt}
                            editedAt={post.editedAt}
                            likes={post.likes}
                            reposts={post.reposts}
                            likedByMe={post.likedByMe}
                            repostedByMe={post.repostedByMe}
                            onDelete={deletePost}
                            onEdit={editPost}
                            onToggleLike={() => toggleLike(post.id)}
                            onToggleRepost={() => toggleRepost(post.id)}
                        />
                    ))
                ) : (
                    <p className="empty-message">
                        Опубликовать свой первый пост
                    </p>
                )}
            </div>
        </section>
    );
}

export default Profile;