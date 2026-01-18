const correctAnswers = {
    q1: 'a',
    q2: 'b',
    q3: 'b',
    q4: 'a',
    q5: 'a',
    q6: 'b',
    q7: 'a',
    q8: 'a',
    q9: 'c',
    q10: 'c',
    q11: 'b',
    q12: 'b'
};

const questionsData = {
    q1: {
        question: "Question 1 : Que signifie HTML ?",
        correct: "a) HyperText Markup Language"
    },
    q2: {
        question: "Question 2 : Quelle balise HTML est utilisée pour créer un lien hypertexte ?",
        correct: "b) &lt;a&gt;"
    },
    q3: {
        question: "Question 3 : Que signifie CSS ?",
        correct: "b) Cascading Style Sheets"
    },
    q4: {
        question: "Question 4 : Quel attribut HTML est utilisé pour définir un style inline ?",
        correct: "a) style"
    },
    q5: {
        question: "Question 5 : Quelle méthode JavaScript est utilisée pour sélectionner un élément par son ID ?",
        correct: "a) getElementById()"
    },
    q6: {
        question: "Question 6 : Quel est le langage de programmation côté serveur le plus utilisé pour le web ?",
        correct: "b) PHP"
    },
    q7: {
        question: "Question 7 : Que signifie SQL ?",
        correct: "a) Structured Query Language"
    },
    q8: {
        question: "Question 8 : Quelle balise HTML est utilisée pour créer un formulaire ?",
        correct: "a) &lt;form&gt;"
    },
    q9: {
        question: "Question 9 : Quel framework JavaScript est développé par Facebook ?",
        correct: "c) React"
    },
    q10: {
        question: "Question 10 : Quelle propriété CSS est utilisée pour changer la couleur du texte ?",
        correct: "c) color"
    },
    q11: {
        question: "Question 11 : Quel protocole est utilisé pour transférer des données sur le web ?",
        correct: "b) HTTP"
    },
    q12: {
        question: "Question 12 : Quelle méthode HTTP est utilisée pour envoyer des données à un serveur ?",
        correct: "b) POST"
    }
};

function validateQuiz() {
    let totalQuestions = Object.keys(correctAnswers).length;
    let unansweredQuestions = [];

    document.querySelectorAll('.question').forEach(question => {
        question.classList.remove('error');
    });

    for (let questionId in correctAnswers) {
        const selectedAnswer = document.querySelector(`input[name="${questionId}"]:checked`);
        if (!selectedAnswer) {
            unansweredQuestions.push(questionId);
            const questionDiv = document.querySelector(`input[name="${questionId}"]`).closest('.question');
            if (questionDiv) {
                questionDiv.classList.add('error');
            }
        }
    }

    if (unansweredQuestions.length > 0) {
        alert(`Veuillez répondre à toutes les questions avant de valider.\n\nIl reste ${unansweredQuestions.length} question(s) non répondue(s).`);
        const firstUnanswered = document.querySelector(`input[name="${unansweredQuestions[0]}"]`).closest('.question');
        if (firstUnanswered) {
            firstUnanswered.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    let score = 0;
    let userAnswers = {};
    let correctAnswersList = [];

    for (let questionId in correctAnswers) {
        const selectedAnswer = document.querySelector(`input[name="${questionId}"]:checked`);
        
        if (selectedAnswer) {
            userAnswers[questionId] = selectedAnswer.value;
            if (selectedAnswer.value === correctAnswers[questionId]) {
                score++;
            } else {
                correctAnswersList.push({
                    question: questionsData[questionId].question,
                    correct: questionsData[questionId].correct
                });
            }
        }
    }

    const percentage = Math.round((score / totalQuestions) * 100);

    const resultDiv = document.getElementById('quizResult');
    const scoreParagraph = document.getElementById('score');
    const correctAnswersDiv = document.getElementById('correctAnswers');

    let message = `Vous avez obtenu ${score} point(s) sur ${totalQuestions} (${percentage}%)`;
    
    if (percentage >= 80) {
        message += " - Excellent travail ! 🌟";
    } else if (percentage >= 60) {
        message += " - Bon travail ! 👍";
    } else if (percentage >= 40) {
        message += " - Pas mal, continuez ! 💪";
    } else {
        message += " - Continuez à apprendre ! 📚";
    }

    scoreParagraph.textContent = message;

    if (correctAnswersList.length > 0) {
        let answersHTML = "<h4>Réponses correctes :</h4><ul>";
        correctAnswersList.forEach(item => {
            answersHTML += `<li><strong>${item.question}</strong><br>Réponse correcte : ${item.correct}</li>`;
        });
        answersHTML += "</ul>";
        correctAnswersDiv.innerHTML = answersHTML;
    } else {
        correctAnswersDiv.innerHTML = "<p>Félicitations ! Vous avez répondu correctement à toutes les questions ! 🎉</p>";
    }

    resultDiv.classList.add('show');

    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const questionDiv = this.closest('.question');
            if (questionDiv) {
                questionDiv.classList.remove('error');
            }
        });
    });
});
