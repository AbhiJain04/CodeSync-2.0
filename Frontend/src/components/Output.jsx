function Output({ output, onRun, isRunning }) {
  return (
    <div className="output-panel">
      <button className="run-button" onClick={onRun} disabled={isRunning}>
        {isRunning ? 'Running...' : '▶ Run Code'}
      </button>
      <pre className="output-text">{output}</pre>
    </div>
  );
}

export default Output;