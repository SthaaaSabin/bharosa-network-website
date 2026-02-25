import { JsonDB } from "@/lib/json-db";
import Link from "next/link";
import styles from "./expertise.module.css";
import { revalidatePath } from "next/cache";

interface ExpertiseArea {
    title: string;
    description: string;
    color: string;
    image: string;
    order: number;
}

async function deleteExpertise(formData: FormData) {
    "use server";
    const title = formData.get("title") as string;

    await JsonDB.update<ExpertiseArea[]>("expertise", [], (areas) =>
        areas.filter(a => a.title !== title)
    );

    revalidatePath("/admin/expertise");
    revalidatePath("/");
}

export default async function ExpertiseAdminPage() {
    const areas = await JsonDB.read<ExpertiseArea[]>("expertise", []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Manage Expertise</h1>
                <Link href="/admin/expertise/new" className={styles.addBtn}>+ Add Area</Link>
            </header>

            <div className={styles.list}>
                {areas.map((area) => (
                    <div key={area.title} className={styles.card}>
                        <div className={styles.info}>
                            <h3>{area.title}</h3>
                            <p>{area.description.substring(0, 100)}...</p>
                        </div>
                        <div className={styles.actions}>
                            <Link href={`/admin/expertise/new?title=${encodeURIComponent(area.title)}`} className={styles.editBtn}>Edit</Link>
                            <form action={deleteExpertise}>
                                <input type="hidden" name="title" value={area.title} />
                                <button type="submit" className={styles.deleteBtn}>Delete</button>
                            </form>
                        </div>
                    </div>
                ))}
            </div>
            {areas.length === 0 && <p>No expertise areas found. Add your first one above!</p>}
        </div>
    );
}
