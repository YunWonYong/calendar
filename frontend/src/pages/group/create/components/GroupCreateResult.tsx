import type { FC } from "react";
import { useMemo } from "react";

import Button from "@/components/Button";
import { BUTTON_COLOR, BUTTON_SIZE } from "@/domains/button/buttonType";
import { GROUP_CREATE_RESULT_PAGE_TEXT } from "@/domains/group/create";
import { GROUP_EMBLEM_TYPE } from "@/domains/group/form";
import { GROUP_CUSTOM_EMBLEM_SOURCE } from "@/domains/group/group";
import useGroupBasicForm from "@/hooks/group/form/basic/UseGroupBasicForm";
import useGroupEmblemForm from "@/hooks/group/form/emblem/UseGroupEmblemForm";
import useLocale from "@/hooks/locale/useLocale";
import usePageMove from "@/hooks/page/move/UsePageMove";

import GroupEmblem from "../../components/GroupEmblem";

import styles from "./GroupCreateResult.module.css";

import type { GroupEmblemProps } from "../../components/GroupEmblem";

type GroupCreateResultProps = {
    groupId: number;
    tag: string;
};

const GroupCreateResult: FC<GroupCreateResultProps> = ({ groupId, tag }) => {
    const { locale } = useLocale();
    const { movePageTo } = usePageMove();
    const { formData: basicFormData } = useGroupBasicForm();
    const { formData: emblemFormData } = useGroupEmblemForm();
    const groupEmblemProps = useMemo<GroupEmblemProps>(() => {
        if (emblemFormData.type === GROUP_EMBLEM_TYPE.CUSTOM && emblemFormData[GROUP_EMBLEM_TYPE.CUSTOM]) {
            const customEmblemData = emblemFormData[GROUP_EMBLEM_TYPE.CUSTOM];
            return {
                emblemType: GROUP_EMBLEM_TYPE.CUSTOM,
                alt: `${basicFormData.fullName} group custom emblem`,
                source: GROUP_CUSTOM_EMBLEM_SOURCE.FILE,
                file: customEmblemData.file,
                imageClassName: styles.customEmblemImage
            };
        }

        const normalEmblemData = emblemFormData[GROUP_EMBLEM_TYPE.NORMAL];
        return {
            emblemType: GROUP_EMBLEM_TYPE.NORMAL,
            bgId: normalEmblemData.bgId,
            iconId: normalEmblemData.iconId,
            size: 256
        };
    }, [emblemFormData, basicFormData.fullName]);

    const { header, button } = GROUP_CREATE_RESULT_PAGE_TEXT[locale];
    return (
        <section
            className={ styles.wrap }
        >
            <header
                className={ styles.header }
            >
                <h1>
                    { header }
                </h1>
            </header>
            <article
                className={ styles.inner }
            >
                <div
                    className={ styles.emblemBox }
                >
                    <GroupEmblem 
                        { ...groupEmblemProps }
                    />
                </div>
                <div
                    className={ styles.basicInfo }
                >
                    <h2
                        className={ styles.groupTitle }
                    >
                        {
                            basicFormData.fullName
                        }
                    </h2>
                    <p>
                        {
                            basicFormData.shortName
                        }
                        <span
                            className={ styles.tag }
                        >
                            #{ tag }
                        </span>
                    </p>
                </div>
                <footer
                    className={ styles.footer }
                >
                    <Button 
                        eventName="GROUP_CREATE_RESULT_PAGE_MOVE_TO_LOBBY"
                        onClick={() => {
                            movePageTo(
                                "/lobby",
                                {
                                    replace: true,
                                },
                            );
                        }}
                        title={ button.lobby }
                        size={ BUTTON_SIZE.LARGE }
                        color={ BUTTON_COLOR.GREEN }
                    />
                    <Button 
                        eventName="GROUP_CREATE_RESULT_PAGE_MOVE_TO_CALENDAR"
                        onClick={() => {
                            movePageTo(
                                `/group/${groupId}`,
                                {
                                    replace: true,
                                }
                            )
                        }}
                        title={ button.calendar }
                        size={ BUTTON_SIZE.LARGE }
                        color={ BUTTON_COLOR.BLUE }
                    />
                </footer>
            </article>
        </section>
    );
};

export default GroupCreateResult;