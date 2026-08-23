import React, { useState } from 'react';
import Fig from './Fig';
import FigButton from './FigButton';
import QuestionInput from './QuestionInput';
import './App.css';

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");

  const [talkSignal, setTalkSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);

  //placeholders for responses (subject to change, maybe)
  const figAnswers = [
    "Fig is thinking about that one.",
    "Hmmm...",
    "I think you just need a snack.",
    "Fig says: absolutely not!",
    "Fig says: absolutely!"
  ];

  const figThoughts = [
    "Fig's favorite color is cerulean!",
    "Fig can eat an entire large pizza. Cheese, please!",
    "Fig doesn't know how to read.",
    "Boo!",
    "Fig doesn't like hats."
  ];

  // Button handlers
  const handleAskFig = () => {
    const cleaned = question.trim();

    if (cleaned === "") {
      setError("Error");
      setResponse("Fig can not answer a question that hasn't been asked.");
      return;
    }

    setError("");

    const random = Math.floor(Math.random() * figAnswers.length);
    setResponse(figAnswers[random]);

    setTalkSignal(Date.now());
  };

  const handleFigThoughts = () => {
    setError("");
    const random = Math.floor(Math.random() * figThoughts.length);
    setResponse(figThoughts[random]);

    setTalkSignal(Date.now());
  };

  const handleClearStage = () => {
    setQuestion("");
    setResponse("");
    setError("");

    setResetSignal(Date.now());
  };

  return (
    <div className="App">
      <h1>Fig Has Thoughts!</h1>

      {/* Puppet Graphic placeholder
      <Fig 
        triggerTalk={talkSignal}
        resetSignal={resetSignal}
      />*/}
      <div className="fig-row">
        <div className="fig-container">
          <Fig triggerTalk={talkSignal} resetSignal={resetSignal} />
        </div>

        {response && (
          <div className="fig-bubble">
            <p>{response}</p>
          </div>
        )}
        
      </div>

      {/* Text field placeholder*/}
      <QuestionInput
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      {/* Buttons placeholder*/}
      <div className='button-row'>
        <FigButton label="Ask Fig" onClick={handleAskFig} />
        <FigButton label="Fig's Thoughts" onClick={handleFigThoughts} />
        <FigButton label="Clear Stage" onClick={handleClearStage} />
      </div>

      {/* Response placeholder
      <div className='fig-bubble'>
        {response ? <p>{response}</p> : <p></p>}
      </div>*/}
    </div>
  );
}

export default App;
