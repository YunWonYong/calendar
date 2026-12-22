import type { FC } from "react";
import { useEffect, useState } from "react";

import GE, { getGroupNormalEmblemId } from "@/components/group/GroupEmblem";
import { GROUP_EMBLEM_TYPE } from "@/domains/group/form";
import { GROUP_CUSTOM_EMBLEM_SOURCE } from "@/domains/group/group";

import styles from "./GroupEmblem.module.css";

import type { BGId } from "@/domains/group/emblemBg";
import type { IconId } from "@/domains/group/emblemIcon";

type CustomGroupEmblemProps = (
    {
        source: typeof GROUP_CUSTOM_EMBLEM_SOURCE.URL;
        url: string;
    } |
    {
        source: typeof GROUP_CUSTOM_EMBLEM_SOURCE.FILE;
        file: File;
    }
) & { 
    emblemType: typeof GROUP_EMBLEM_TYPE.CUSTOM; 
    alt: string; 
    containerClassName?: string;
    imageClassName?: string;
};

type NormalGroupEmblemProps = {
    emblemType: typeof GROUP_EMBLEM_TYPE.NORMAL;
    bgId: BGId;
    iconId: IconId;
    size?: number;
};

export type GroupEmblemProps = (CustomGroupEmblemProps | NormalGroupEmblemProps);

const GroupEmblem: FC<GroupEmblemProps> = (props) => {
    return (
        <div>
            {
                props.emblemType === GROUP_EMBLEM_TYPE.CUSTOM
                    ?   <CustomGroupEmblem  {...props } />
                    :   <NormalGroupEmblem { ...props } />
            }
        </div>
    );
};

const CustomGroupEmblem: FC<CustomGroupEmblemProps> = (props) => {
    const [url, setUrl] = useState<string>("");
    useEffect(() => {
        if (props.source === GROUP_CUSTOM_EMBLEM_SOURCE.URL) {
            setUrl(props.url);
            return;
        }

        
        const url = URL.createObjectURL(props.file);
        setUrl(url);

        return () => {
            URL.revokeObjectURL(url);
            setUrl("");
        };
    }, [props]);

    const { containerClassName = "", imageClassName = "" } = props;
    return (
        <GE
            type={ props.emblemType }
            alt={ props.alt }
            url={ url }
            containerClassName={ `${styles.imageContainer} ${containerClassName}` }
            imageClassName={ `${styles.image} ${ imageClassName }` }
        />
    );
};

const NormalGroupEmblem: FC<NormalGroupEmblemProps> = (props) => {
    return (
        <GE
            type={ props.emblemType }
            id={ getGroupNormalEmblemId(props.bgId, props.iconId) }
            size={ props.size }
            bgClassName={ styles.iconBg }
        />
    );
};

export default GroupEmblem;