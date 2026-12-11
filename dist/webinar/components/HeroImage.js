'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
// Start the entrance only when pixels are decoded, including a cached image.
export default function HeroImage(props) {
    const image = useRef(null);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const element = image.current;
        let disposed = false;
        async function reveal() {
            if (!element.naturalWidth)
                return;
            try {
                await element.decode();
            }
            catch { /* A loaded image can still be painted. */ }
            if (!disposed)
                setReady(true);
        }
        element.addEventListener('load', reveal);
        if (element.complete)
            reveal();
        return () => {
            disposed = true;
            element.removeEventListener('load', reveal);
        };
    }, []);
    return _jsx("img", { ...props, ref: image, "data-image-ready": ready ? 'true' : 'false' });
}
