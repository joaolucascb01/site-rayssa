import { useEffect, useState } from "react";

function Home() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 500);
  }, []);

  return (
    <div style={styles.container}>
      <div style={{
        ...styles.content,
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(30px)"
      }}>
        <h1 style={styles.title}>Rayssa...</h1>
        <p style={styles.subtitle}>
          Eu fiz algo especial pra você ❤️
        </p>
        <button style={styles.button}>
          Entrar
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100%",
    background: "radial-gradient(circle at 30% 20%, #1db954 0%, #121212 40%, #000 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
    animation: "bgMove 10s infinite alternate"
  },
  content: {
    transition: "all 1.2s ease"
  },
  title: {
    fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
    color: "white",
    marginBottom: "20px",
    fontWeight: "600",
    textShadow: "0 0 20px rgba(255,255,255,0.3)"
  },
  subtitle: {
    color: "#e0e0e0",
    marginBottom: "40px",
    fontSize: "1.1rem"
  },
  button: {
    background: "rgba(29,185,84,0.9)",
    backdropFilter: "blur(10px)",
    border: "none",
    padding: "16px 80px",
    fontSize: "1.1rem",
    borderRadius: "50px",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 15px 35px rgba(29,185,84,0.4)",
    transition: "0.3s ease"
  }
};

export default Home;