import type { FC, ReactNode } from "react";

import styles from "./Wrap.module.css";

const Wrap: FC<{ children: ReactNode; }> = ({ children }) => {
    return (
        <div
            className={ styles.wrap }
        >
            {
                children
            }
        </div>
    );
};

export default Wrap;