import { JsonDB } from "@/lib/json-db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import styles from "../../expertise/expertise.module.css";

interface IntentAction {
    label: string;
    type: string;
    actionKey: string;
}

interface IntentResponse {
    text: string;
    actions: IntentAction[];
}

interface Intent {
    tag: string;
    keywords: string[];
    responses: IntentResponse[];
}

interface IntentsData {
    intents: Intent[];
}

async function saveIntent(formData: FormData) {
    "use server";

    const originalTag = formData.get("originalTag") as string;
    const tag = formData.get("tag") as string;
    const keywords = (formData.get("keywords") as string).split(",").map(k => k.trim()).filter(Boolean);
    const responseText = formData.get("responseText") as string;

    // Simple parsing for one action for now
    const actionLabel = formData.get("actionLabel") as string;
    const actionKey = formData.get("actionKey") as string;

    const actions: IntentAction[] = actionLabel ? [{
        label: actionLabel,
        type: "navigate",
        actionKey: actionKey || "/"
    }] : [];

    const newIntent: Intent = {
        tag,
        keywords,
        responses: [{
            text: responseText,
            actions
        }]
    };

    await JsonDB.update<IntentsData>("intents", { intents: [] }, (data) => {
        const isNew = !originalTag;

        // Clean Slate Logic: If we only have placeholders
        const isPlaceholderOnly = data.intents.every(i => i.tag === "greeting" || i.tag === "mobility");

        if (isNew && isPlaceholderOnly) {
            return { intents: [newIntent] };
        }

        if (isNew) {
            return { intents: [...data.intents, newIntent] };
        } else {
            return {
                intents: data.intents.map(i => i.tag === originalTag ? newIntent : i)
            };
        }
    });

    revalidatePath("/admin/assistant");
    redirect("/admin/assistant");
}

export default async function IntentEditPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
    const { tag } = await searchParams;
    const data = await JsonDB.read<IntentsData>("intents", { intents: [] });
    const intent = tag ? data.intents.find(i => i.tag === tag) : null;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{tag ? "Edit Intent" : "Add New Intent"}</h1>

            <form action={saveIntent} className={styles.form}>
                <input type="hidden" name="originalTag" value={tag || ""} />

                <div className={styles.formGroup}>
                    <label htmlFor="tag">Tag (Unique ID)</label>
                    <input type="text" id="tag" name="tag" defaultValue={intent?.tag || ""} required className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="keywords">Keywords (comma separated)</label>
                    <input type="text" id="keywords" name="keywords" defaultValue={intent?.keywords.join(", ") || ""} required className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="responseText">Response Text</label>
                    <textarea id="responseText" name="responseText" defaultValue={intent?.responses[0]?.text || ""} rows={4} required className={styles.textarea} />
                </div>

                <div className={styles.formGroup}>
                    <label>Call to Action (Optional)</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input type="text" name="actionLabel" placeholder="Button Label" defaultValue={intent?.responses[0]?.actions[0]?.label || ""} className={styles.input} />
                        <input type="text" name="actionKey" placeholder="Link (e.g. /#expertise)" defaultValue={intent?.responses[0]?.actions[0]?.actionKey || ""} className={styles.input} />
                    </div>
                </div>

                <div className={styles.actions}>
                    <button type="submit" className={styles.saveBtn}>Save Intent</button>
                    <Link href="/admin/assistant" className={styles.cancelLink}>Cancel</Link>
                </div>
            </form>
        </div>
    );
}
