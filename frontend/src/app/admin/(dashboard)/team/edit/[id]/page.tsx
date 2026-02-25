import { JsonDB } from "@/lib/json-db";
import styles from "../../team.module.css";
import TeamMemberForm from "../../TeamMemberForm";

interface Member {
    id: string | number;
    name: string;
    role: string;
    bio: string;
    image?: string | null;
}

export default async function EditTeamMemberPage({ params }: { params: { id: string } }) {
    const members = await JsonDB.read<Member[]>("team_data", []);
    const member = members.find(m => String(m.id) === params.id);

    if (!member) {
        return <div className={styles.container}>Member not found</div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Edit Team Member</h1>
            <TeamMemberForm initialMember={member} isEdit={true} />
        </div>
    );
}
