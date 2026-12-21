import { useContext, useMemo } from "react";

import GroupMembersFormContext from "@/contexts/group/form/members/GroupMembersFormContext";
import { GROUP_MEMBER_TYPE } from "@/domains/group/member";
import NotInitializedError from "@/lib/context/NotInitializedError";

import type { GroupMembersUIData } from "@/domains/group/form";

const useGroupMembersForm = () => {
    const ctx = useContext(GroupMembersFormContext);

    if (ctx === null) {
        throw new NotInitializedError("GroupEmblemFormContext");
    }

    const members = useMemo<GroupMembersUIData>(() => {
        const UIData: GroupMembersUIData = {
            [GROUP_MEMBER_TYPE.LEADER]: null,
            [GROUP_MEMBER_TYPE.SUB_LEADER]: [],
            [GROUP_MEMBER_TYPE.NORMAL]: [],
        }
        ctx.formData.members.forEach((member) => {
            switch (member.type) {
                case GROUP_MEMBER_TYPE.LEADER:
                    UIData[GROUP_MEMBER_TYPE.LEADER] = member;
                    break;
                case GROUP_MEMBER_TYPE.SUB_LEADER:
                    UIData[GROUP_MEMBER_TYPE.SUB_LEADER].push(member);
                    break;
                case GROUP_MEMBER_TYPE.NORMAL:
                    UIData[GROUP_MEMBER_TYPE.NORMAL].push(member);
                    break;
            }
        });
        return UIData;
    }, [ctx.formData.members]);

    const result = useMemo(
        () => {
            return {
                formData: ctx.formData,
                isValidFormData: ctx.isValidFormData,
                addMember: ctx.addMember,
                removeMember: ctx.removeMember,
                modifyMember: ctx.modifyMember,
                members,
                isCurrentUserGroupLeader: ctx.isCurrentUserGroupLeader,
            };
        }, 
        [
            ctx.formData,
            ctx.isValidFormData, 
            ctx.addMember,
            ctx.removeMember,
            ctx.modifyMember,
            members,
            ctx.isCurrentUserGroupLeader
        ]
    );
    return result;
};

export default useGroupMembersForm;