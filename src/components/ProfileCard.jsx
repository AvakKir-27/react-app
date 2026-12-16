import { useUser } from "../context/UserContext";

function ProfileCard() {
    const { userName, nickname, description, avatar } = useUser();

    return (
        <section className="profile-card">
            <div className="profile">
                <div className="avatar">
                    {avatar ? (
                        <img
                            className="profile-avatar"
                            src={avatar}
                            alt="Аватар"
                        />
                    ) : (
                        userName.charAt(0).toUpperCase() || "?"
                    )}
                </div>
                <div className="profile-info">
                    <h2>{userName}</h2>
                    <p>@{nickname}</p>
                </div>
                {description && (
                    <p className="profile-description">{description}</p>
                )}
            </div>
        </section>
    );
}

export default ProfileCard;