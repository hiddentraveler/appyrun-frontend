// types/novnc-next.d.ts or src/novnc-next.d.ts
declare module 'novnc-next' {
    interface RFBOptions {
        shared?: boolean;
        scaleViewport?: boolean;
        resizeSession?: boolean;
        viewOnly?: boolean;
        // ...any other custom properties as needed
        _display?: {
            autoscale: (enable: boolean) => void;
            // add other methods if needed
        };
    }

    class RFB {
        constructor(
            target: HTMLElement,
            url: string,
            options?: RFBOptions
        );
        connect(): void;
        disconnect(): void;
        sendCredentials(credentials: { password: string }): void;
        addEventListener(event: string, cb: (...args: any[]) => void): void;
        // Patch in custom noVNC properties
        scaleViewport?: boolean;
        resizeSession?: boolean;
        viewOnly?: boolean;
        _display?: {
            autoscale: (enable: boolean) => void;
        }
    }

    export default RFB;
}
