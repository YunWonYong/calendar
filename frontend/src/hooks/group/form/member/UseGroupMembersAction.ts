import { useCallback, useContext } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import GroupMembersFormContext from "@/contexts/group/form/members/GroupMembersFormContext";
import NotInitializedError from "@/lib/context/NotInitializedError";
import { isNullOrUndefined } from "@/lib/validation/validation";

import type { GroupMemberStatusTypes, GroupMemberTypes } from "@/domains/group/member";

const useGroupMembersAction = () => {
    const ctx = useContext(GroupMembersFormContext);

    if (ctx === null) {
        throw new NotInitializedError("GroupEmblemFormContext");
    }

    const modifyMemberStatus = useCallback((userId: number, status: GroupMemberStatusTypes) => {
        const targetMember = ctx.formData.members.find(member => member.userId === userId);
        consoleLogger.debug(`useGroupMembersAction-modifyMemberStatus \n\targs[userId: ${userId}, status: ${status}]\n\ttarget: ${JSON.stringify(targetMember)}`);

        if (isNullOrUndefined(targetMember)) {
            return;
        }

        ctx.modifyMember(
            "status",
            {
                ...targetMember,
                status,
            }
        );
    }, [ctx.formData.members, ctx.modifyMember]);

    const modifyMemberType = useCallback((userId: number, type: GroupMemberTypes) => {
        const targetMember = ctx.formData.members.find(member => member.userId === userId);
        consoleLogger.debug(`useGroupMembersAction-modifyMemberType \n\targs[userId: ${userId}, type: ${type}]\n\ttarget: ${JSON.stringify(targetMember)}`);

        if (isNullOrUndefined(targetMember)) {
            return;
        }

        ctx.modifyMember(
            "type",
            {
                ...targetMember,
                type,
            }
        );
    }, [ctx.formData.members, ctx.modifyMember]);

    
    return {
        addMember: ctx.addMember,
        removeMember: ctx.removeMember,
        modifyMemberStatus,
        modifyMemberType
    };
};

export default useGroupMembersAction;