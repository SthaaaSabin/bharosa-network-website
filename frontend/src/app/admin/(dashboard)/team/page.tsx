interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    image?: string;
    keywords: string[];
    order: number;
}

import { JsonDB } from "@/lib/json-db";
import Link from "next/link";
import styles from "./team.module.css";
import { revalidatePath } from "next/cache";

async function deleteMember(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;

    await JsonDB.update<TeamMember[]>("team_data", [], (members) =>
        members.filter(m => m.id !== id)
    );

    revalidatePath("/admin/team");
}

export default async function TeamAdminPage() {
    const members = await JsonDB.read<TeamMember[]>("team_data", []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Team Management</h1>
                <Link href="/admin/team/new" className={styles.addBtn}>+ Add Member</Link>
            </header>

            <div className={styles.memberList}>
                {members.map((member) => (
                    <div key={member.id} className={styles.memberCard}>
                        <div className={styles.memberInfo}>
                            <div className={styles.memberName}>{member.name}</div>
                            <div className={styles.memberRole}>{member.role}</div>
                        </div>
                        <div className={styles.actions}>
                            <Link href={`/admin/team/edit/${member.id}`} className={styles.editBtn}>Edit</Link>
                            <form action={deleteMember}>
                                <input type="hidden" name="id" value={member.id} />
                                <button type="submit" className={styles.deleteBtn}>Delete</button>
                            </form>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
