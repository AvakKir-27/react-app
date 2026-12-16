import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";

function Home() {
    const { posts, toggleLike, toggleRepost, editPost } = usePosts();

    return (
        <section>
            <h1>Главная</h1>
            <div className="feed">
                <h2>Лента</h2>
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
                            onEdit={editPost}
                            onToggleLike={() => toggleLike(post.id)}
                            onToggleRepost={() => toggleRepost(post.id)}
                        />
                    ))
                ) : (
                    <p>Пока нет публикаций</p>
                )}
            </div>
        </section>
    );
}

export default Home;