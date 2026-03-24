export class QuizEngine {
    constructor(data) {
        this.data = data;
        this.index = 0;
        this.score = 0;
        this.answers = [];
    }

    getCurrentQuestion() {
        return this.data[this.index];
    }

    answerQuestion(selected) {
        const current = this.getCurrentQuestion();
        const correct = current.answer;

        const isCorrect = selected === correct;
        if (isCorrect) this.score++;

        this.answers.push({
            question: current.question,
            selected,
            correct,
            isCorrect
        });

        this.index++;
    }

    isFinished() {
        return this.index >= this.data.length;
    }

    getScorePercent() {
        return Math.round((this.score / this.data.length) * 100);
    }
}