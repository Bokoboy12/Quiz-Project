import "./Home.css";

function Home() {
  return (
    <section className="hero-section">
      <div className="container">
        <h1>
          <span>Ambisius </span>Quiz
        </h1>
        <p>
          Mini Quiz Ambis adalah platform kuis berbasis web untuk membantu
          pengguna berlatih dan menguji pengetahuan melalui berbagai subtest.
          Soal dibuat oleh sistem backend, sementara frontend bertanggung jawab
          memberikan pengalaman pengguna yang rapi, cepat, dan mudah dipahami
        </p>
        <button className="start-btn">Start Quiz</button>
      </div>
    </section>
  );
}

export default Home;
