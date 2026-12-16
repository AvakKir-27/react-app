import { useState } from "react";
function Actions({
    likes = 0,
    reposts = 0,
    likedByMe = false,
    repostedByMe = false,
    onToggleLike,
    onToggleRepost,
}) {
    return (
        <div className="actions">
            <button
                className={likedByMe ? "action-active" : ""}
                onClick={onToggleLike}
            >
                &#10084; {likes}
            </button>
            <button
                className={repostedByMe ? "action-active" : ""}
                onClick={onToggleRepost}
            >
                🔁 {reposts}
            </button>
        </div>
    );
}

export default Actions;