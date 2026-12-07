import useGroupCreateForm from "@/hooks/group/create/UseGroupCreateForm";

import Container from "@/components/Container";
import styles from "./GroupCreateFormArticle.module.css";

const GroupCreateFormArticle = () => {
    const { FormComponent } = useGroupCreateForm();
    return (
        <article
            className={ styles.groupCreateFromArticle }
        >
            <Container>
                {
                    FormComponent && 
                        <FormComponent />
                }
            </Container>
        </article>
    );
};

export default GroupCreateFormArticle;