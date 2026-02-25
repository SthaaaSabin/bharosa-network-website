import styles from "../team.module.css";
import TeamMemberForm from "../TeamMemberForm";

export default function NewTeamMemberPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Add New Team Member</h1>
            <TeamMemberForm />
        </div>
    );
}
