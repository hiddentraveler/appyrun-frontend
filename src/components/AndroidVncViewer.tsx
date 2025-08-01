"use client";
import RFB from 'novnc-next';
import { useEffect, useRef } from 'react';

export default function AndroidVncViewer() {
    const vncRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (vncRef.current) {
            const rfb = new RFB(vncRef.current, 'ws://localhost:6080/', {
                shared: true,
            });
            if (rfb._display) {
                rfb._display.autoscale(true);
            }

            return () => rfb.disconnect();
        }
    }, []);

    return (
        <div
            ref={vncRef}
            style={{
                width: 360,
                height: 640,
                background: '#000',
                overflow: 'hidden',
                display: 'inline-block',
                // You can use aspectRatio if you want responsive
            }}
            className="vnc-container"
        />
    );
}
