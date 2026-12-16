import TimeOut from "./TimeOut.js";

export default class Slide {
    private index: number;
    private slide: Element | undefined;
    private timeOut: TimeOut | null;
    private pausedTimeout: TimeOut | null;
    private paused: boolean = false;
    private thumbItems: HTMLElement[] = [];
    private thumb: HTMLElement | null | undefined = null;

    constructor(
        protected container: Element,
        protected elements: Element[],
        protected controls: Element,
        protected time: number = 5000,
    ) {
        let storedSlide = localStorage.getItem("activeSlide");

        this.index = storedSlide ? Number(storedSlide) : 0;
        this.slide = this.elements[this.index];
        this.init();
        this.timeOut = null;
        this.pausedTimeout = null;
    }

    public hide(el: Element): void {
        el.classList.remove("active");

        if(el instanceof HTMLVideoElement){
            el.currentTime= 0;
            el.pause();
        }
    }

    public show(index: number): void {
        this.elements.forEach((element, i) => {
            if (i === index) {
                element.classList.add("active");
                this.index = index;
                this.slide = element;
            } else {
                this.hide(element);
            }
        });

        if(this.thumbItems.length) {
            this.thumb = this.thumbItems[this.index];

            this.thumbItems.forEach((item) => item.classList.remove("active"));

            this.thumb?.classList.add("active");
        }

        localStorage.setItem("activeSlide", String(this.index));

        if(this.slide instanceof HTMLElement){
            this.autoVideo();
        }else{
            this.auto(this.time);
        }
    }

    private autoVideo(): void {
        if(!(this.slide instanceof HTMLVideoElement)) return;

        
        this.slide.muted = true;
        this.slide.play();
        let video = this.slide;

        this.slide.addEventListener("playing", () => {
           let firstPlay = true;

           if(firstPlay && video.duration > 0){
                this.auto(video.duration * 1000);
                firstPlay = false;
           }
        });

    }

    private prev(): void {

        if(this.paused) return;

        if (this.index === 0) {
            this.show(this.elements.length - 1);
            return;
        }

        this.show(this.index - 1);
    }

    private next(): void {

        if(this.paused) return;

        const lastIndex = this.elements.length - 1;
        
        if (this.index === lastIndex) {
            this.show(0);
            return;
        }

        this.show(this.index + 1);

    }

    public auto(time:number): void {
        this.timeOut?.clear();
        this.timeOut = new TimeOut(() => {
            this.next();
        }, time);

        if(this.thumb) {
            this.thumb.style.animationDuration = `${time}ms`;
        }
    }

    public pause(): void {
        document.body.classList.add("paused");
        this.pausedTimeout = new TimeOut(() => {
            this.paused = true;
            this.timeOut?.pause();
            this.thumb?.classList.add("paused");
            if(this.slide instanceof HTMLVideoElement){
                this.slide.pause();
            }
        }, 300);
    }

    public continue(): void {
        this.pausedTimeout?.clear();
        document.body.classList.remove("paused");

        if(this.paused){
            this.paused = false;
            this.timeOut?.continue();
            this.thumb?.classList.remove("paused");

            if(this.slide instanceof HTMLVideoElement){
                this.slide.play();
            }
        }
    }

    private addControls(): void {
        const prevButton = document.createElement("button");
        const nextButton = document.createElement("button");
        nextButton.addEventListener('pointerup', () => this.next());
        prevButton.addEventListener('pointerup', () => this.prev());
        prevButton.innerText = "Anterior";
        nextButton.innerText = "Próximo";
        this.controls.appendChild(prevButton);
        this.controls.appendChild(nextButton);
        this.controls.addEventListener('pointerdown',()=>this.pause());
        document.addEventListener('pointerup',()=>this.continue());
        document.addEventListener('touchend',()=>this.continue());
    }

    private addThumbItems(): void {
        const thumbContainer = document.createElement("div");
        thumbContainer.id = "slide-thumbs";

        for (let i = 0; i < this.elements.length; i++) {
            thumbContainer.innerHTML += `
                <span data-index="${i}">
                    <span class="thumb-item"></span>
                </span>
            `;
        }

        this.controls.appendChild(thumbContainer);
        this.thumbItems = Array.from(document.querySelectorAll(".thumb-item"));
    }

    private init(): void {
        this.addControls();
        this.addThumbItems();
        this.show(this.index);
    }
}
