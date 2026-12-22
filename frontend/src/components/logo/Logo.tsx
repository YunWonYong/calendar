import Link from "../Link";
import LogoImage from "../LogoImage";

import styles from "./Logo.module.css";

const Logo = () => {
    return (
        <Link
            className={ styles.logoBox }
            to="/"
        >
            <div
                className={ styles.logoImgBox }
            >
                <LogoImage 
                    className={ styles.logo }
                />
            </div>
            <div
                className={ styles.logoTextBox }
            >
                <span>
                    Our
                </span>
                <span>
                    Calendar
                </span>
            </div>
        </Link>
    );
};

export default Logo;