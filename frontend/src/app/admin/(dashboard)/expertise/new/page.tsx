import { JsonDB } from "@/lib/json-db";
import styles from "../expertise.module.css";
import ExpertiseForm from "../ExpertiseForm";

interface ExpertiseArea {
    title: string;
    description: string;
    color: string;
    image: string;
    order: number;
}

export default async function ExpertiseEditPage({ searchParams }: { searchParams: Promise<{ title?: string }> }) {
    const { title: editTitle } = await searchParams;
    const areas = await JsonDB.read<ExpertiseArea[]>("expertise", []);
    const area = editTitle ? areas.find(a => a.title === editTitle) : undefined;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{editTitle ? "Edit Expertise Area" : "Add New Expertise Area"}</h1>
            <ExpertiseForm initialArea={area} isEdit={!!editTitle} />
        </div>
    );
}
