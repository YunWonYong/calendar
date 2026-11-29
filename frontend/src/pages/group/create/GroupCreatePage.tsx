import { useMemo } from "react";

import GroupCreateFlowProvider from "@/contexts/group/create/GroupCreateFlowProvider";
import GroupCreateFormProvider from "@/contexts/group/create/GroupCreateFormProvider";
import GroupBasicFormProvider from "@/contexts/group/form/basic/GroupBasicFormProvider";
import GroupEmblemFormProvider from "@/contexts/group/form/emblem/GroupEmblemFormProvider";
import GroupMembersFormProvider from "@/contexts/group/form/members/GroupMembersFormProvider";
import { GROUP_MEMBER_STATUS, GROUP_MEMBER_TYPE } from "@/domains/group/member";
import useAuth from "@/hooks/auth/useAuth";
import { isNullOrUndefined } from "@/lib/validation/validation";

import GroupCreateForm from "./layout/GroupCreateForm";

import type { GroupMemberServerData } from "@/domains/group/member";


const CreateGroupPage = () => {
    const { userInfo, isLoading } = useAuth();
    const memberServerData = useMemo<GroupMemberServerData | undefined>(() => {
        if (isLoading || isNullOrUndefined(userInfo)) {
            return;
        }

        return {
            [GROUP_MEMBER_TYPE.LEADER]: {
                userId: userInfo.id,
                type: GROUP_MEMBER_TYPE.LEADER,
                tag: userInfo.tag,
                nickname: userInfo.nickname,
                profileImage: userInfo.profileImage,
                profileImageType: userInfo.profileImageType,
                status: GROUP_MEMBER_STATUS.PENDING,
            },
            [GROUP_MEMBER_TYPE.SUB_LEADER]: [],
            [GROUP_MEMBER_TYPE.NORMAL]: [],
        };
    }, [isLoading, userInfo]);
    return (
        <GroupCreateFlowProvider>
            <GroupBasicFormProvider>
                <GroupEmblemFormProvider>
                    <GroupMembersFormProvider
                        formData={ memberServerData }
                    >
                        <GroupCreateFormProvider>
                            <GroupCreateForm />
                        </GroupCreateFormProvider>
                    </GroupMembersFormProvider>
                </GroupEmblemFormProvider>
            </GroupBasicFormProvider>
        </GroupCreateFlowProvider>
    );
};

export default CreateGroupPage;