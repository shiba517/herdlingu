import React, { useState, useEffect } from 'react';
import { AlertCircle, RotateCcw, Trophy } from 'lucide-react';

// Word list for the game
const WORD_LIST = [
  'REACT', 'TYPES', 'CODES', 'GAMES', 'PLAYS', 'WORDS', 'BUILDS', 'TESTS',
  'FRAME', 'STACK', 'QUERY', 'ARRAY', 'CLASS', 'FUNCTION', 'LOGIC', 'ALERT',
  'INPUT', 'MOUSE', 'CLICK', 'STYLE', 'FORMS', 'STATE', 'PROPS', 'HOOKS',
  'ROUTE', 'FETCH', 'ASYNC', 'AWAIT', 'PARSE', 'ERROR', 'DEBUG', 'MERGE'
];

type LetterStatus = 'correct' | 'present' | 'absent' | 'empty';

interface Letter {
  char: string;
  status: LetterStatus;
}

const LingoGame: React.FC = () => {
  const [targetWord, setTargetWord] = useState<string>('');
  const [currentGuess, setCurrentGuess] = useState<string>('');
  const [guesses, setGuesses] = useState<Letter[][]>([]);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [won, setWon] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [shake, setShake] = useState<boolean>(false);
  const [wordLength, setWordLength] = useState<number>(5);
  const [timing, setTiming] = useState<boolean>(false);
  const [seconds, setSeconds] = useState(5);

  const [currentGuess2, setCurrentGuess2] = useState<string>('');

  // Initialize game
  useEffect(() => {
    startNewGame();
    console.log('First useEffect: ' + currentGuess2.length);
  }, []);


  const startNewGame = () => {
    const randomWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    setTargetWord(randomWord);
    setCurrentGuess('');
    setGuesses([]);
    setGameOver(false);
    setWon(false);
    setMessage('Guess the 5-letter word!');
    setShake(false);
    // setTimer(true);
  };

  const startTimer = () => {
    setTiming(true);
    console.log('Has been set: ' + timing)
  }
  if (guesses.length == 0 && currentGuess2.length == 1) {
    console.log('First hit')
    // startTimer();
  }

  useEffect(() => {
  if (!timing) return;         // only run when timing is true
  if (gameOver) return;
  if (seconds <= 0) {
    handleSubmit();
    return;
  }

  if (guesses.length == 0) {
    console.log('If statement');
    setTiming(true);
  }

  const timer = setTimeout(() => {
    setSeconds(s => s - 1);    // IMPORTANT: use functional update
  }, 1000);

  return () => clearTimeout(timer);
}, [timing, seconds, gameOver]);

  const updateCurrentGuest2 = (e: string) => {
    const guess = e;
    setCurrentGuess2(guess);
    if (guess.length == wordLength) {
      // handleSubmit();
    }

    checkLength(guess);
  }

  const checkLength = (word: string) => {
    if (word.length == wordLength) {
    } else {
      return
    }
  }

  const enterGuess = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  }

  const firstTimer = () => {
    if (guesses.length == 0 && currentGuess2.length == 1) {
      setTiming(true);
      console.log('Start timer')
    } 
  }
  // firstTimer();

  const checkGuess = (guess: string): Letter[] => {
    const result: Letter[] = [];
    const targetLetters = targetWord.split('');
    const guessLetters = guess.split('');
    const used = new Array(5).fill(false);

    // First pass: mark correct positions
    for (let i = 0; i < 5; i++) {
      if (guessLetters[i] === targetLetters[i]) {
        result[i] = { char: guessLetters[i], status: 'correct' };
        used[i] = true;
      } else {
        result[i] = { char: guessLetters[i], status: 'absent' };
      }
    }

    // Second pass: mark present letters
    for (let i = 0; i < 5; i++) {
      if (result[i].status === 'correct') continue;

      for (let j = 0; j < 5; j++) {
        if (!used[j] && guessLetters[i] === targetLetters[j]) {
          result[i].status = 'present';
          used[j] = true;
          break;
        }
      }
    }

    return result;
  };

  const handleSubmit = () => {
    resetTimer();
    const currentGuess = currentGuess2;


    if (currentGuess.length !== 5) {
      setMessage('Word must be 5 letters!');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      
      setGameOver(true);
      setMessage(`Game Over! You ran out of time.`);
      
      resetTimer();
      
      return;
    }

    const result = checkGuess(currentGuess.toUpperCase());
    const newGuesses = [...guesses, result];
    setGuesses(newGuesses);

    // Check if won
    if (currentGuess.toUpperCase() === targetWord) {
      setWon(true);
      setGameOver(true);
      resetTimer();
      setMessage(`🎉 Congratulations! You won in ${newGuesses.length} ${newGuesses.length === 1 ? 'guess' : 'guesses'}!`);
    } else if (newGuesses.length >= 5) {
      setGameOver(true);
      setMessage(`Game Over! The word was: ${targetWord}`);
      resetTimer();
    } else {
      setMessage(`${5 - newGuesses.length} ${5 - newGuesses.length === 1 ? 'guess' : 'guesses'} remaining`);
      setCurrentGuess2('');
      startTimer();
    }

    setCurrentGuess('');
  };

  const resetTimer = () => {
    alert('Timer will be reset');
    setTiming(false);
    setSeconds(5);
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (gameOver) return;

    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Backspace') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < 5) {
      setCurrentGuess(prev => prev + e.key.toUpperCase());
    }
  };

  const getLetterColor = (status: LetterStatus): string => {
    switch (status) {
      case 'correct': return 'bg-green-500 border-green-600 text-white';
      case 'present': return 'bg-yellow-500 border-yellow-600 text-red-600';
      case 'absent': return 'bg-gray-400 border-gray-500 text-white';
      default: return 'bg-white border-gray-300';
    }
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4"
      // onKeyDown={handleKeyPress}
      onKeyDown={enterGuess}
      tabIndex={0}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-purple-600 mb-2">LINGO</h1>
          <p className="text-gray-600">Guess the 5-letter word</p>
          <p className="text-red-600">Timer: {timing}</p>
          <p className="text-red-600">the time: {seconds}</p>
          <button
            onClick={startTimer}
            className='bg-pink-500 p-4'
          >Start timer</button>
          <p className="text-blue-600">Current guess: {currentGuess2}</p>
        </div>

        {/* Message */}
        <div className="mb-6 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${
            won ? 'bg-green-100 text-green-800' : 
            gameOver ? 'bg-red-100 text-red-800' : 
            'bg-blue-100 text-blue-800'
          }`}>
            {won && <Trophy className="w-5 h-5" />}
            {!won && gameOver && <AlertCircle className="w-5 h-5" />}
            <span className="font-semibold">{message}</span>
          </div>
        </div>

        {/* Game Board */}
        <div className="space-y-2 mb-6">
          {/* Previous guesses */}
          {guesses.map((guess, guessIndex) => (
            <div key={guessIndex} className="flex gap-2 justify-center">
              {guess.map((letter, letterIndex) => (
                <div
                  key={letterIndex}
                  className={`w-14 h-14 border-2 rounded-lg flex items-center justify-center text-2xl font-bold transition-all duration-300 ${getLetterColor(letter.status)}`}
                  style={{
                    animationDelay: `${letterIndex * 100}ms`
                  }}
                >
                  {letter.char}
                </div>
              ))}
            </div>
          ))}

          {/* Current guess row */}
          {!gameOver && guesses.length < wordLength && (
            <div className={`flex gap-2 justify-center ${shake ? 'animate-shake' : ''}`}>
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-14 h-14 border-2 border-gray-300 rounded-lg flex items-center justify-center text-2xl font-bold bg-white text-pink-600"
                >
                  {currentGuess[i] || ''}
                </div>
              ))}
            </div>
          )}

          {/* Empty rows */}
          {[...Array(Math.max(0, wordLength - guesses.length - (gameOver ? 0 : 1)))].map((_, i) => (
            <div key={`empty-${i}`} className="flex gap-2 justify-center">
              {[...Array(5)].map((_, j) => (
                <div
                  key={j}
                  className="w-14 h-14 border-2 border-gray-200 rounded-lg bg-gray-50"
                />
              ))}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="space-y-3 my-4 flex">
            <input
                type="text"
                // value={currentGuess}
                // onChange={(e) => setCurrentGuess(e.target.value)}
                value={currentGuess2.toUpperCase()}
                onChange={(e) => updateCurrentGuest2(e.target.value)}
                maxLength={5}
                className="w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 py-3 px-6 text-yellow-600 text-center"
                placeholder="Type your 5-letter guess"
            />
        </div>
        
        <div className="space-y-3">
          {!gameOver && (
            <button
              onClick={handleSubmit}
              disabled={currentGuess2.length !== 5}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Submit Guess
            </button>
          )}
          
          <button
            onClick={startNewGame}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            New Game
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-6 text-sm text-gray-600 space-y-2">
          <p className="font-semibold">How to play:</p>
          <ul className="space-y-1 ml-4">
            <li>• Type a 5-letter word and press Enter or Submit</li>
            <li>• <span className="inline-block w-4 h-4 bg-green-500 rounded"></span> Green = correct letter & position</li>
            <li>• <span className="inline-block w-4 h-4 bg-yellow-500 rounded"></span> Yellow = correct letter, wrong position</li>
            <li>• <span className="inline-block w-4 h-4 bg-gray-400 rounded"></span> Gray = letter not in word</li>
            <li>• You have 5 attempts to guess the word</li>
          </ul>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default LingoGame;