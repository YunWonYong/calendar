import type { FC } from "react";
import { memo, useMemo } from "react";

import Image from "@/components/Image";
import { USER_PROFILE_IMAGE_TYPE } from "@/domains/user/userType";

import styles from "./UserProfileImage.module.css";

import DEFAULT_USER_PROFILE from "@/assets/user/default_profile.png";

import type { UserProfileImageType } from "@/domains/user/userType";

type UserProfileImageProps = { 
    alt: string; 
    profileImage: string; 
    profileImageType: UserProfileImageType;
    size?: "small" | "middle" | "large";
    type?: "cycle" | "normal";
};

const UserProfileImage: FC<UserProfileImageProps> = memo(({ alt, profileImage, profileImageType, type = "cycle", size = "large" }) => {
    const src = useMemo(() => {
        if (profileImageType === USER_PROFILE_IMAGE_TYPE.ID) {
            return DEFAULT_USER_PROFILE;
        }

        return profileImage;
    }, [profileImage, profileImageType]);
    return (
        <div
            className={ styles.wrap }
            data-type={ type }
            data-size={ size }
        >
            <Image 
                alt={ alt }
                src={ src }
            />
        </div>
    );
});

export default UserProfileImage;