function About() {
    const features = [
        {
            icon: "📝",
            title: "Посты",
            text: "Создание, редактирование и удаление публикаций. Можно прикрепить картинку.",
        },
        {
            icon: "❤️",
            title: "Лайки и репосты",
            text: "Toggle-логика без накрутки — повторный клик отменяет действие.",
        },
        {
            icon: "🌓",
            title: "Тёмная и светлая темы",
            text: "Переключение темы сохраняется между сессиями в localStorage.",
        },
        {
            icon: "👤",
            title: "Профиль",
            text: "Имя, никнейм, описание и аватарка — всё настраивается.",
        },
        {
            icon: "🌤",
            title: "Погода",
            text: "Текущая погода по данным Open-Meteo API.",
        },
        {
            icon: "💱",
            title: "Курс валют",
            text: "Актуальные курсы ЦБ РФ через открытое API.",
        },
        {
            icon: "🎭",
            title: "Развлечения",
            text: "Анекдоты и цитаты из внешних API с локальным фолбэком.",
        },
        {
            icon: "📋",
            title: "Черновики",
            text: "Незавершённый пост автоматически сохраняется в localStorage.",
        },
    ];

    const stack = [
        "React 18",
        "React Router",
        "Context API",
        "localStorage",
        "Fetch API",
        "CSS",
    ];

    return (
        <section className="page about">
            <div className="about-info">
                <h1>О Проекте</h1>
                <p className="about-lead">
                    Social Network — учебный проект на React, демонстрирующий
                    работу с состоянием, роутингом, localStorage и внешними API.
                    Здесь можно вести профиль, публиковать посты, ставить лайки
                    и репосты, следить за погодой и курсом валют.
                </p>
            </div>

            <div className="about-info">
                <h2>Что умеет</h2>
                <div className="about-features-grid">
                    {features.map((f) => (
                        <div className="about-feature-card" key={f.title}>
                            <div className="about-feature-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="about-info">
                <h2>Стек технологий</h2>
                <div className="about-stack-list">
                    {stack.map((s) => (
                        <span className="about-stack-item" key={s}>
                            {s}
                        </span>
                    ))}
                </div>
            </div>

            <div className="about-info">
                <h2>Об обучении</h2>
                <p className="about-lead">
                    Проект выполнен в рамках обучения веб-разработке в колледже
                    «Академия TOP». Цель — закрепить на практике React,
                    компонентный подход и работу с внешними сервисами.
                </p>
            </div>

            <img
                src="https://static.vecteezy.com/system/resources/thumbnails/024/316/087/small_2x/project-management-marketing-analysis-and-development-online-successful-strategy-motivation-and-leadership-modern-flat-cartoon-style-illustration-on-white-background-vector.jpg"
                alt="Иллюстрация проекта"
            />
        </section>
    );
}

export default About;