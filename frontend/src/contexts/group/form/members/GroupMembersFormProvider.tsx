import type { FC, ReactNode } from "react";
import { useCallback, useMemo } from "react";

import { GROUP_MEMBERS_FORM_ACTIONS } from "@/domains/group/form";
import { GROUP_MEMBER_ERROR_CODE, GROUP_MEMBER_TYPE } from "@/domains/group/member";
import useGroupFormReducer from "@/hooks/group/form/UseGroupFormReducer";
import { isNullOrUndefined } from "@/lib/validation/validation";

import { getDefaultState, reducer } from "./GroupMembersForm";
import GroupMembersFormContext from "./GroupMembersFormContext";

import type { GroupFormProviderCommonProps, GroupMemberFormDataType, GroupMembersContextType, GroupMembersFormState } from "@/domains/group/form";
import type { GroupMemberErrorCode, GroupMemberServerData, GroupMemberType, GroupMemberTypes } from "@/domains/group/member";
import type { PlanBenefitType } from "@/domains/plan/planContextType";

const checkAddedMaxMemberCount = (members: GroupMemberFormDataType[], targetMemberType: GroupMemberTypes, maxCount: number): GroupMemberErrorCode | null => {
    if (targetMemberType === GROUP_MEMBER_TYPE.SUB_LEADER) {
        const subLeaders = members.filter(member => member.type === targetMemberType);

        if (subLeaders.length + 1 > maxCount) {
            return GROUP_MEMBER_ERROR_CODE.EXCEED_SUB_LEADER_MEMBERS;
        }
    } else if (targetMemberType === GROUP_MEMBER_TYPE.NORMAL) {
        if (members.length + 1 > maxCount) {
            return GROUP_MEMBER_ERROR_CODE.EXCEED_NORMAL_MEMBERS;
        }
    }

    return null;
};

type GroupMembersFormProviderProps = { 
    children: ReactNode; 
    groupLeaderPlanBenefit: PlanBenefitType;
    formData?: GroupMemberServerData;
} & GroupFormProviderCommonProps;

const GroupMembersFormProvider: FC<GroupMembersFormProviderProps> = ({ children, formData, groupLeaderPlanBenefit, isCreatePage = false, isCurrentUserGroupLeader }) => {
    const [state, dispatch] = useGroupFormReducer<GroupMembersFormState>(
        getDefaultState(formData, isCreatePage),
        reducer
    );

    const isValidFormData = useCallback(() => {
        const { errorCode, formData: { members } } = state;

        if (errorCode) {
            return false;
        }

        const leaderMembers: GroupMemberFormDataType[] = [];
        const subLeaderMembers: GroupMemberFormDataType[] = [];
        members.forEach(member => {
            switch (member.type) {
                case GROUP_MEMBER_TYPE.LEADER:
                    leaderMembers.push(member);
                    return;
                case GROUP_MEMBER_TYPE.SUB_LEADER:
                    subLeaderMembers.push(member);
                    return;
            }
        });

        let memberErrorCode: GroupMemberErrorCode | null = null;

        if (leaderMembers.length !== 1) {
            memberErrorCode = leaderMembers.length === 0
            ?   GROUP_MEMBER_ERROR_CODE.REQUIRED_LEADER_MEMBER
            :   GROUP_MEMBER_ERROR_CODE.EXCEED_LEADER_MEMBER;
        } else if (subLeaderMembers.length > groupLeaderPlanBenefit.maxSubLeaders.value) {
            memberErrorCode = GROUP_MEMBER_ERROR_CODE.EXCEED_SUB_LEADER_MEMBERS;
        } else if (members.length > groupLeaderPlanBenefit.maxOwnedGroupMembers.value) {
            memberErrorCode = GROUP_MEMBER_ERROR_CODE.EXCEED_NORMAL_MEMBERS;
        }
        
        if (isNullOrUndefined(memberErrorCode)) {
            return true;
        }
        
        dispatch({
            type: GROUP_MEMBERS_FORM_ACTIONS.SET_ERROR_CODE,
            errorCode: memberErrorCode,
        });
        
        return false;
    }, [state.formData.members, state.errorCode, groupLeaderPlanBenefit.maxOwnedGroupMembers, groupLeaderPlanBenefit.maxSubLeaders]);

    const addMember = useCallback((member: GroupMemberType) => {
        if (!isCurrentUserGroupLeader) {
            dispatch({
                type: GROUP_MEMBERS_FORM_ACTIONS.SET_ERROR_CODE,
                errorCode: GROUP_MEMBER_ERROR_CODE.MANIPULATION_FORBIDDEN,
            });
            return;
        }

        const { errorCode, formData: { members } } = state;

        if (errorCode) {
            return;
        }
        
        const checkErrorCode = checkAddedMaxMemberCount(
            members, 
            member.type, 
            member.type === GROUP_MEMBER_TYPE.SUB_LEADER
                ?   groupLeaderPlanBenefit.maxSubLeaders.value
                :   groupLeaderPlanBenefit.maxOwnedGroupMembers.value
        );

        if (!isNullOrUndefined(checkErrorCode)) {
            dispatch({
                type: GROUP_MEMBERS_FORM_ACTIONS.SET_ERROR_CODE,
                errorCode: checkErrorCode,
            });
            return;
        }

        dispatch({ 
            type: GROUP_MEMBERS_FORM_ACTIONS.ADD_MEMBER, 
            data: member,
        });
    }, [state.errorCode, state.formData.members, groupLeaderPlanBenefit.maxOwnedGroupMembers, groupLeaderPlanBenefit.maxSubLeaders, isCurrentUserGroupLeader]);

    const removeMember = useCallback((userId: number) => {
        if (!isCurrentUserGroupLeader) {
            dispatch({
                type: GROUP_MEMBERS_FORM_ACTIONS.SET_ERROR_CODE,
                errorCode: GROUP_MEMBER_ERROR_CODE.MANIPULATION_FORBIDDEN,
            });
            return;
        }

        dispatch({ 
            type: GROUP_MEMBERS_FORM_ACTIONS.REMOVE_MEMBER,
            userId 
        });
    }, [isCurrentUserGroupLeader]);

    const modifyMember = useCallback((changeValueType: "status" | "type", member: GroupMemberType) => {
        if (!isCurrentUserGroupLeader) {
            dispatch({
                type: GROUP_MEMBERS_FORM_ACTIONS.SET_ERROR_CODE,
                errorCode: GROUP_MEMBER_ERROR_CODE.MANIPULATION_FORBIDDEN,
            });
            return;
        }
        
        if (changeValueType === "type") {
            const maxCount = member.type === GROUP_MEMBER_TYPE.SUB_LEADER
                ? groupLeaderPlanBenefit.maxSubLeaders.value
                : groupLeaderPlanBenefit.maxOwnedGroupMembers.value;
            const errorCode = checkAddedMaxMemberCount(state.formData.members, member.type, maxCount);
    
            if (errorCode) {
                dispatch({
                    type: GROUP_MEMBERS_FORM_ACTIONS.SET_ERROR_CODE,
                    errorCode,
                });
                return;
            }
        }
        
        dispatch({
            type: GROUP_MEMBERS_FORM_ACTIONS.MODIFY_MEMBER,
            data: member
        });
    }, [state.formData.members, isCurrentUserGroupLeader, groupLeaderPlanBenefit.maxOwnedGroupMembers, groupLeaderPlanBenefit.maxSubLeaders]);

    const value = useMemo<GroupMembersContextType>(() => {
        return {
            formData: state.formData,
            isValidFormData,
            addMember,
            removeMember,
            modifyMember,
            isCurrentUserGroupLeader,
        };
    }, [state.formData, addMember, removeMember, modifyMember, isValidFormData, isCurrentUserGroupLeader]);
    return (
        <GroupMembersFormContext.Provider
            value={ value }
        >
            {
                children
            }
        </GroupMembersFormContext.Provider>
    );
};

export default GroupMembersFormProvider;