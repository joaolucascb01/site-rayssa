import { useRef, useState, useEffect } from "react";
import "./App.css";

function App() {
  const audioRef = useRef(null);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");
  const [showFinal, setShowFinal] = useState(false);
  const [daysTogether, setDaysTogether] = useState(0);
  const [progress, setProgress] = useState(0);

  // 📅 Contador automático
  useEffect(() => {
    const updateDays = () => {
      const startDate = new Date(2024, 1, 13);
      const now = new Date();
      const diff = now - startDate;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      setDaysTogether(days);
    };

    updateDays();
    const interval = setInterval(updateDays, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  const messages = [
    { time: 5, text: "Desde que você entrou na minha vida..." },
    { time: 15, text: "Tudo ficou mais leve, mais bonito." },
    { time: 25, text: "Essa música me lembra o quanto eu amo você." },
    { time: 40, text: "E o quanto eu sou grato por ter você comigo." }
  ];

  const toggleMusic = () => {
    if (!playing) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    setPlaying(!playing);
  };

  // 🎵 Progresso + mensagens
  useEffect(() => {
    const interval = setInterval(() => {
      if (audioRef.current && audioRef.current.duration) {
        const currentTime = audioRef.current.currentTime;
        const duration = audioRef.current.duration;

        setProgress((currentTime / duration) * 100);

        const message = messages.find(
          m => Math.floor(currentTime) === m.time
        );

        if (message) {
          setCurrentMessage(message.text);
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      {/* 🎬 INTRO COM FOTO */}
      {!started ? (
        <div className="intro">

          <img
            src="/fotoantiga.jpeg"
            alt="Nossa história"
            className="intro-photo"
          />

          <h1>Rayssa...</h1>
          <p>Eu fiz algo especial pra você ❤️</p>

          <button onClick={() => setStarted(true)}>
            Entrar
          </button>

        </div>
      ) : (
        <>
          {/* 🎵 PLAYER */}
          <div className="player">
            <img src="/capa.jpeg" alt="Capa" className="cover" />
            <h2>Nossa Música</h2>
            <p>Especial para Rayssa ❤️</p>

            <button onClick={toggleMusic} className="play-btn">
              {playing ? "Pausar" : "Tocar"}
            </button>

            <audio ref={audioRef} src="/terçadetarde.mp3" />

            {playing && (
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            )}
          </div>

          {/* 💬 MENSAGEM */}
          {currentMessage && (
            <div className="message">{currentMessage}</div>
          )}

          {/* 📅 CONTADOR */}
          <div className="counter">
            <h3>Estamos juntos há</h3>
            <h1>{daysTogether} dias ❤️</h1>
            <p>Desde 13/02/2024</p>
          </div>

          {/* 📸 GALERIA */}
          <div className="gallery">
            <img src="/foto1.jpeg" alt="Nós 1" />
            <img src="/foto2.jpeg" alt="Nós 2" />
          </div>

          {/* ❤️ FINAL */}
          <div className="final">
            {!showFinal ? (
              <button
                className="love-btn"
                onClick={() => setShowFinal(true)}
              >
                Rayssa, clica aqui ❤️
              </button>
            ) : (
              <div className="love-message">

                <p className="small-text">
                  Se eu pudesse voltar no tempo<br />
                  e escolher tudo outra vez…
                </p>

                <h1>Eu escolheria você.</h1>

                <p>
                  Escolheria te encontrar,<br />
                  te conhecer,<br />
                  me apaixonar por você de novo.
                  <br /><br />
                  Porque amar você foi<br />
                  a melhor decisão da minha vida.
                </p>

                <h2 className="highlight">
                  Eu amo você mais do que palavras conseguem explicar.
                </h2>

                <p>
                  Obrigado por cada um desses <strong>{daysTogether} dias</strong>.<br />
                  Eles são os dias mais felizes da minha história.
                </p>

                <div className="hearts-bg">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <span key={i}>❤️</span>
                  ))}
                </div>

              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;