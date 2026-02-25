import { JsonDB } from "@/lib/json-db";
import Link from "next/link";
import styles from "../expertise/expertise.module.css";
import { revalidatePath } from "next/cache";

interface Intent {
    tag: string;
    keywords: string[];
}

interface IntentsData {
    intents: Intent[];
}

async function deleteIntent(formData: FormData) {
    "use server";
    const tag = formData.get("tag") as string;

    await JsonDB.update<IntentsData>("intents", { intents: [] }, (data) => ({
        ...data,
        intents: data.intents.filter(i => i.tag !== tag)
    }));

    revalidatePath("/admin/assistant");
}

export default async function AssistantAdminPage() {
    const data = await JsonDB.read<IntentsData>("intents", { intents: [] });

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>AI Assistant Intents</h1>
                <Link href="/admin/assistant/new" className={styles.addBtn}>+ Add Intent</Link>
            </header>

            <div className={styles.list}>
                {data.intents.map((intent) => (
                    <div key={intent.tag} className={styles.card}>
                        <div className={styles.info}>
                            <h3>{intent.tag}</h3>
                            <p>Keywords: {intent.keywords.join(", ")}</p>
                        </div>
                        <div className={styles.actions}>
                            <Link href={`/admin/assistant/new?tag=${intent.tag}`} className={styles.editBtn}>Edit</Link>
                            <form action={deleteIntent}>
                                <input type="hidden" name="tag" value={intent.tag} />
                                <button type="submit" className={styles.deleteBtn}>Delete</button>
                            </form>
                        </div>
                    </div>
                ))}
            </div>
            {data.intents.length === 0 && <p>No intents found. Teach the assistant something!</p>}
        </div>
    );
}
