import type { FC, HTMLAttributes, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import styles from "./Container.module.css";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    onReachEnd?: () => void;
}

const Container: FC<ContainerProps> = ({ children, className, onReachEnd, ...props }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const sentinelRef = useRef<HTMLDivElement | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const element = document.querySelector(hash);

        if (!element) return;

        requestAnimationFrame(() => {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    }, [hash]);

    useEffect(() => {
        const root = containerRef.current;
        const sentinel = sentinelRef.current;

        if (!root || !sentinel || !onReachEnd) {
            return;
        }

        const sentinelPx = root.clientHeight * 0.1;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    onReachEnd();
                }
            },
            {
                root,
                rootMargin: `0px 0px ${sentinelPx}px 0px`
            }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [onReachEnd]);

    const onScroll = (e: React.UIEvent<HTMLDivElement, UIEvent>) => {
        if (props.onScroll) {
            props.onScroll(e);
        }

        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        
        timeoutRef.current = setTimeout(() => {
            if (containerRef.current) {
                containerRef.current.setAttribute("data-is-scrolling", "false");
            }
        }, 300);

        if (containerRef.current) {
            containerRef.current.setAttribute("data-is-scrolling", "true");
        }
    };

    return (
        <div
            { ...props }    
            ref={ containerRef }
            className={ `${styles.container} ${className ?? ""}` }
            onScroll={ onScroll }
        >
            {
                children
            }
            { onReachEnd && <div ref={ sentinelRef } style={{ height: 1 }} /> }
        </div>
    );
};

export default Container;