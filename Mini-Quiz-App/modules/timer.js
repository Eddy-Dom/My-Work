export class Timer {
    constructor(duration, onEnd, updateUI) {
        this.time = duration;
        this.interval = null;
        this.onEnd = onEnd;
        this.updateUI = updateUI;
    }

    start() {
        this.interval = setInterval(() => {
            this.time--;
            this.updateUI(this.time);

            if (this.time <= 0) {
                clearInterval(this.interval);
                this.onEnd();
            }
        }, 1000);
    }

    stop() {
        clearInterval(this.interval);
    }
}