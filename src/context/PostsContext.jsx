import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext();

export function PostsProvider({ children }) {
    const [posts, setPosts] = useState(() => {
        const savedPosts = localStorage.getItem("posts");
        if (savedPosts) {
            const parsed = JSON.parse(savedPosts);
            return parsed.map((p) => ({
                ...p,
                image: p.image ?? "",
                likes: p.likes ?? 0,
                reposts: p.reposts ?? 0,
                likedByMe: p.likedByMe ?? false,
                repostedByMe: p.repostedByMe ?? false,
                createdAt: p.createdAt ?? null,
                editedAt: p.editedAt ?? null,
            }));
        }

        return [
            {
                id: 1,
                title: "text text text",
                text: "post post post",
                image: "",
                author: "Кирилл",
                createdAt: Date.now(),
                editedAt: null,
                likes: 0,
                reposts: 0,
                likedByMe: false,
                repostedByMe: false,
            },
        ];
    });

    useEffect(() => {
        localStorage.setItem("posts", JSON.stringify(posts));
    }, [posts]);

    function toggleLike(id) {
        setPosts((prev) =>
            prev.map((p) =>
                p.id === id
                    ? {
                          ...p,
                          likes: p.likedByMe
                              ? Math.max(0, p.likes - 1)
                              : p.likes + 1,
                          likedByMe: !p.likedByMe,
                      }
                    : p
            )
        );
    }

    function toggleRepost(id) {
        setPosts((prev) =>
            prev.map((p) =>
                p.id === id
                    ? {
                          ...p,
                          reposts: p.repostedByMe
                              ? Math.max(0, p.reposts - 1)
                              : p.reposts + 1,
                          repostedByMe: !p.repostedByMe,
                      }
                    : p
            )
        );
    }

    function editPost(id, updates) {
        setPosts((prev) =>
            prev.map((p) =>
                p.id === id
                    ? { ...p, ...updates, editedAt: Date.now() }
                    : p
            )
        );
    }

    return (
        <PostsContext.Provider
            value={{
                posts,
                setPosts,
                toggleLike,
                toggleRepost,
                editPost,
            }}
        >
            {children}
        </PostsContext.Provider>
    );
}

export function usePosts() {
    return useContext(PostsContext);
}