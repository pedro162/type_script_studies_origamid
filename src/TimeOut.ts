export default class TimeOut {
    private id: number;
    private start: number;
    private timeLeft: number;

    constructor(
        private handler: TimerHandler,
        private time: number,

    ){
        this.id = setTimeout(this.handler, this.time);
        this.start = Date.now();
        this.timeLeft = this.time;
    }

    public clear(): void {
        clearTimeout(this.id);
    }

    public pause(): void {
        this.timeLeft -= Date.now() - this.start;
        this.clear();
    }

    public continue(): void {
        this.start = Date.now();
        this.clear();
        this.id = setTimeout(this.handler, this.timeLeft);
    }
}