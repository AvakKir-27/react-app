import { useEffect, useState } from "react";

const FALLBACK_JOKES = [
    {
        type: "twopart",
        setup: "— Доктор, у меня провалы в памяти!",
        delivery: "— А вы когда-нибудь пробовали… э-э… что вы хотели спросить?",
        category: "Fallback",
    },
    {
        type: "single",
        text: "Штирлиц подошёл к окну. Из окна дуло. Штирлиц закрыл окно. Дуло исчезло.",
        category: "Fallback",
    },
    {
        type: "single",
        text: "Купил кактус. Теперь думаю, кто из нас двоих колючее.",
        category: "Fallback",
    },
];

const FALLBACK_QUOTES = [
    { text: "Знание — сила.", author: "Фрэнсис Бэкон" },
    {
        text: "Не важно, как медленно ты идёшь, главное — не останавливаться.",
        author: "Конфуций",
    },
    {
        text: "Единственный способ делать великие дела — любить то, что ты делаешь.",
        author: "Стив Джобс",
    },
];

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// fetch с таймаутом — если API завис, отвалимся через 6 секунд и пойдём на фолбэк
async function fetchJSON(url, timeout = 6000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } finally {
        clearTimeout(timer);
    }
}

function FunPage() {
    const [tab, setTab] = useState("joke");
    const [joke, setJoke] = useState(null);
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(false);

    async function loadJoke() {
        setLoading(true);
        try {
            // 1) JokeAPI v2 с русским языком
            try {
                const data = await fetchJSON(
                    "https://v2.jokeapi.dev/joke/Any?lang=ru"
                );
                if (data.error) throw new Error("api error");
                setJoke({
                    type: data.type,
                    text: data.type === "single" ? data.joke : null,
                    setup: data.setup || null,
                    delivery: data.delivery || null,
                    category: data.category || null,
                });
                return;
            } catch (e) {
                console.warn("JokeAPI failed, fallback →", e.message);
            }

            // 2) official-joke-api (английский, но очень стабильный)
            try {
                const data = await fetchJSON(
                    "https://official-joke-api.appspot.com/random_joke"
                );
                setJoke({
                    type: "twopart",
                    setup: data.setup,
                    delivery: data.punchline,
                    category: data.type,
                });
                return;
            } catch (e) {
                console.warn("official-joke-api failed, fallback →", e.message);
            }

            // 3) Локальный пул — работает всегда
            setJoke(pickRandom(FALLBACK_JOKES));
        } finally {
            setLoading(false);
        }
    }

    async function loadQuote() {
        setLoading(true);
        try {
            // 1) dummyjson — стабильный, CORS открыт
            try {
                const data = await fetchJSON(
                    "https://dummyjson.com/quotes/random"
                );
                setQuote({ text: data.quote, author: data.author });
                return;
            } catch (e) {
                console.warn("dummyjson failed, fallback →", e.message);
            }

            // 2) quotable.io
            try {
                const data = await fetchJSON(
                    "https://api.quotable.io/random"
                );
                setQuote({ text: data.content, author: data.author });
                return;
            } catch (e) {
                console.warn("quotable failed, fallback →", e.message);
            }

            // 3) Локальный пул
            setQuote(pickRandom(FALLBACK_QUOTES));
        } finally {
            setLoading(false);
        }
    }

    function loadCurrent() {
        if (tab === "joke") loadJoke();
        else loadQuote();
    }

    useEffect(() => {
        if (tab === "joke") loadJoke();
        else loadQuote();
    }, [tab]);

    return (
        <section className="fun-page">
            <h1>Развлечения</h1>
            <p className="fun-subtitle">
                Случайный анекдот или цитата дня
            </p>

            <div className="fun-tabs">
                <button
                    type="button"
                    className={tab === "joke" ? "fun-tab active" : "fun-tab"}
                    onClick={() => setTab("joke")}
                >
                    Анекдот
                </button>
                <button
                    type="button"
                    className={tab === "quote" ? "fun-tab active" : "fun-tab"}
                    onClick={() => setTab("quote")}
                >
                    Цитата дня
                </button>
            </div>

            <div className="fun-box">
                {loading && <p className="fun-loading">Загрузка…</p>}

                {!loading && tab === "joke" && joke && (
                    <div className="fun-content">
                        {joke.type === "single" ? (
                            <p className="fun-text">{joke.text}</p>
                        ) : (
                            <>
                                <p className="fun-text">{joke.setup}</p>
                                <p className="fun-punchline">{joke.delivery}</p>
                            </>
                        )}
                        {joke.category && (
                            <span className="fun-category">{joke.category}</span>
                        )}
                    </div>
                )}

                {!loading && tab === "quote" && quote && (
                    <div className="fun-content">
                        <p className="fun-text">«{quote.text}»</p>
                        <p className="fun-author">— {quote.author}</p>
                    </div>
                )}
            </div>

            <button
                type="button"
                className="fun-refresh"
                onClick={loadCurrent}
                disabled={loading}
            >
                {loading ? "Загрузка…" : "Ещё"}
            </button>
        </section>
    );
}

export default FunPage;