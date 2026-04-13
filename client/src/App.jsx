import styles from './App.module.css';

function App() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Hello, React!</h1>
      <p className={styles.description}>The compiler is handling the heavy lifting now.</p>
    </div>
  )
}

export default App;