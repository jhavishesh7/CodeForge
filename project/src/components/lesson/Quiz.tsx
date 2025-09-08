import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, CheckCircle, XCircle, Award } from 'lucide-react';
import { getQuizResult, saveQuizResult } from '../../utils/storage';

const Quiz = ({ lesson, day, showHints, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const quiz = lesson.quiz;
  const savedResult = getQuizResult(day);

  useEffect(() => {
    if (savedResult) {
      setAnswers(savedResult.answers);
      setScore(savedResult.score);
      setShowResults(true);
    }
  }, [savedResult]);

  const handleAnswer = (questionIndex, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }));
  };

  const submitQuiz = () => {
    let correctAnswers = 0;
    quiz.questions.forEach((question, index) => {
      if (answers[index] === question.correct) {
        correctAnswers++;
      }
    });
    
    const finalScore = correctAnswers;
    setScore(finalScore);
    setShowResults(true);
    
    const result = {
      score: finalScore,
      total: quiz.questions.length,
      answers,
      timestamp: new Date().toISOString()
    };
    
    saveQuizResult(day, result);
    onComplete();
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
            passed ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
          }`}>
            {passed ? (
              <Award className="text-green-500" size={32} />
            ) : (
              <XCircle className="text-red-500" size={32} />
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
            Quiz Complete!
          </h2>
          
          <div className="mb-6">
            <div className={`text-4xl font-bold mb-2 ${passed ? 'text-green-500' : 'text-red-500'}`}>
              {percentage}%
            </div>
            <p className="text-gray-600 dark:text-slate-400">
              You got {score} out of {quiz.questions.length} questions correct
            </p>
          </div>

          <div className="space-y-4 text-left max-w-2xl mx-auto">
            {quiz.questions.map((question, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === question.correct;
              
              return (
                <div key={index} className={`p-4 rounded-lg border ${
                  isCorrect 
                    ? 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700' 
                    : 'bg-red-50 dark:bg-red-900 border-red-200 dark:border-red-700'
                }`}>
                  <div className="flex items-start space-x-3">
                    {isCorrect ? (
                      <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                    ) : (
                      <XCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-slate-800 dark:text-white mb-2">
                        {question.question}
                      </p>
                      <p className="text-sm mb-1">
                        <span className="font-medium">Your answer:</span> {userAnswer}
                      </p>
                      {!isCorrect && (
                        <p className="text-sm">
                          <span className="font-medium">Correct answer:</span> {question.correct}
                        </p>
                      )}
                      {question.explanation && (
                        <p className="text-sm text-gray-600 dark:text-slate-400 mt-2">
                          {question.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6">
            <button
              onClick={resetQuiz}
              className="px-6 py-2 bg-brand-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const isLastQuestion = currentQuestion === quiz.questions.length - 1;
  const canSubmit = Object.keys(answers).length === quiz.questions.length;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          <HelpCircle className="inline mr-3" size={24} />
          Knowledge Quiz
        </h2>
        <div className="text-sm text-gray-600 dark:text-slate-400">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </div>
      </div>

      <div className="mb-6">
        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
          <div
            className="bg-brand-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-lg font-medium text-slate-800 dark:text-white mb-4">
          {question.question}
        </h3>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <label
              key={index}
              className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${
                answers[currentQuestion] === option
                  ? 'bg-brand-primary bg-opacity-10 border-brand-primary'
                  : 'bg-gray-50 dark:bg-slate-700 border-gray-200 dark:border-slate-600 hover:border-brand-primary'
              }`}
            >
              <input
                type="radio"
                name={`question-${currentQuestion}`}
                value={option}
                checked={answers[currentQuestion] === option}
                onChange={(e) => handleAnswer(currentQuestion, e.target.value)}
                className="mr-3 text-brand-primary focus:ring-brand-primary"
              />
              <span className="text-slate-800 dark:text-white">{option}</span>
            </label>
          ))}
        </div>
      </motion.div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
        >
          Previous
        </button>

        <div className="flex space-x-3">
          {!isLastQuestion ? (
            <button
              onClick={() => setCurrentQuestion(Math.min(quiz.questions.length - 1, currentQuestion + 1))}
              disabled={!answers[currentQuestion]}
              className="px-4 py-2 bg-brand-primary text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-opacity-90 transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              onClick={submitQuiz}
              disabled={!canSubmit}
              className="px-6 py-2 bg-green-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-600 transition-colors"
            >
              Submit Quiz
            </button>
          )}
        </div>
      </div>

      {showHints && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700"
        >
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">💡 Quiz Tips:</h4>
          <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
            <li>• Read each question carefully before selecting an answer</li>
            <li>• You can navigate between questions using the Previous/Next buttons</li>
            <li>• You need to answer all questions before submitting</li>
            <li>• Aim for 70% or higher to pass the quiz</li>
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Quiz;