import { useState } from "react";
import RegisterModal from "./components/register";
import LoginModal from "./components/login";
import "./Home.css";

function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <h1>
            <span>Ambis mini </span>Quiz.
          </h1>
          <p>
            Mini Quiz Ambis adalah platform kuis berbasis web untuk membantu
            pengguna berlatih dan menguji pengetahuan melalui berbagai subtest.
            Soal dibuat oleh sistem backend, sementara frontend bertanggung
            jawab memberikan pengalaman pengguna yang rapi, cepat, dan mudah
            dipahami
          </p>
          <div className="btn">
            <button className="start-btn" onClick={() => setShowLogin(true)}>
              Login
            </button>
            <button
              className="regist-btn"
              onClick={() => {
                setShowRegister(true);
              }}
            >
              Register
            </button>
          </div>
        </div>
      </section>
      
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}
    </>
  );
}

export default Home;
