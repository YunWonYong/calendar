import type { FC, ReactNode } from "react";

import styles from "./Overlay.module.css";

const Overlay: FC<{ children: ReactNode; onClick?: (event?: React.MouseEvent<HTMLDivElement, MouseEvent>) => void; }> = ({ children, onClick }) => {
    return (
        <div
            className={ styles.overlay }
            onClick={event => {
                if (onClick) {
                    onClick(event);
                }
            }}
        >
            {
                children
            }
        </div>
    );
};

export default Overlay;