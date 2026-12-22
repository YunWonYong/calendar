
import { GroupCreateFlowStepByFormType } from "@/domains/group/create";
import useGroupCreateFlow from "@/hooks/group/create/UseGroupCreateFlow";

import GroupCreateFormArticle from "../components/GroupCreateFormArticle";

import GroupCreateFooter from "./GroupCreateFooter";
import GroupCreateHeader from "./GroupCreateHeader";
import GroupCreateStepIndicator from "./GroupCreateStepIndicator";

import styles from "./GroupCreateForm.module.css";

const GroupCreateForm = () => { 
    const { steps: { current } } = useGroupCreateFlow();
    return (
        <section
            className={ styles.groupCreateFormWrap }
        >
            <div
                className={ styles.groupCreateFormInner }
            >
                <GroupCreateHeader />
                <div
                    className={ styles.groupCreateForm }
                >
                    <GroupCreateStepIndicator />
                    <GroupCreateFormArticle />
                    {
                        current !== GroupCreateFlowStepByFormType.RESULT &&
                            <GroupCreateFooter />
                    }
                </div>
            </div>
        </section>
    );
};

export default GroupCreateForm;