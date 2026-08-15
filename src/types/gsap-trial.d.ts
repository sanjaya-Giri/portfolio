declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(target: any, vars?: any);
    chars: any[];
    words: any[];
    revert(): void;
  }
}

declare module "gsap-trial/ScrollSmoother" {
  export class ScrollSmoother {
    static create(config: any): ScrollSmoother;
    static refresh(force?: boolean): void;
    scrollTo(target: any, smooth?: boolean | string, position?: string): void;
    paused(value?: boolean): any;
    scrollTop(value?: number): void;
  }
}
