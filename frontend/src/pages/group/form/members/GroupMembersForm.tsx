import GroupMembersList from "./GroupMembersList";
import GroupMembersSearchBox from "./GroupMembersSearchBox";

import styles from "./GroupMembersForm.module.css";

const GroupMembersForm = () => {
    return (
        <section
            className={ styles.groupMembersFormWrap }
        >
            <GroupMembersSearchBox />
            <GroupMembersList />
        </section>
    );
};

export default GroupMembersForm;