import { JsonDB } from "@/lib/json-db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import Link from "next/link";
import styles from "../../expertise/expertise.module.css";

interface ProductStat {
    label: string;
    value: string;
}

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    themeColor: string;
    website: string;
    client: string;
    timeline: string;
    role: string;
    challenge: string;
    solution: string;
    techStack: string[];
    stats: ProductStat[];
    features: string[];
    order: number;
}

async function saveProduct(formData: FormData) {
    "use server";

    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const themeColor = formData.get("themeColor") as string;
    const website = formData.get("website") as string;
    const client = formData.get("client") as string;
    const timeline = formData.get("timeline") as string;
    const role = formData.get("role") as string;
    const challenge = formData.get("challenge") as string;
    const solution = formData.get("solution") as string;

    const techStack = (formData.get("techStack") as string).split(",").map(t => t.trim()).filter(Boolean);
    const features = (formData.get("features") as string).split("\n").map(f => f.trim()).filter(Boolean);

    // Stats parsing (simplified for now, expected to be comma separated key:value)
    const statsRaw = (formData.get("stats") as string).split(",").map(s => s.trim()).filter(Boolean);
    const stats: ProductStat[] = statsRaw.map(s => {
        const [label, value] = s.split(":").map(p => p.trim());
        return { label, value };
    }).filter(s => s.label && s.value);

    await JsonDB.update<Product[]>("products_data", [], (products) => {
        const isNew = !id;

        // Clean Slate Logic: IDs like "1", "2" indicate placeholders
        const hasPlaceholders = products.some(p => p.id.length < 5);

        if (isNew && hasPlaceholders) {
            return [{
                id: uuidv4(),
                name,
                description,
                category,
                themeColor,
                website,
                client,
                timeline,
                role,
                challenge,
                solution,
                techStack,
                stats,
                features,
                order: 0
            }];
        }

        if (isNew) {
            return [...products, {
                id: uuidv4(),
                name,
                description,
                category,
                themeColor,
                website,
                client,
                timeline,
                role,
                challenge,
                solution,
                techStack,
                stats,
                features,
                order: products.length
            }];
        } else {
            return products.map(p => p.id === id ? {
                ...p,
                name,
                description,
                category,
                themeColor,
                website,
                client,
                timeline,
                role,
                challenge,
                solution,
                techStack,
                stats,
                features
            } : p);
        }
    });

    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");
    redirect("/admin/products");
}

export default async function ProductEditPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
    const { id } = await searchParams;
    const products = await JsonDB.read<Product[]>("products_data", []);
    const product = id ? products.find(p => p.id === id) : null;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{id ? "Edit Product" : "Add New Product"}</h1>

            <form action={saveProduct} className={styles.form} style={{ maxWidth: '800px' }}>
                <input type="hidden" name="id" value={id || ""} />

                <div className={styles.formGroup}>
                    <label htmlFor="name">Product Name</label>
                    <input type="text" id="name" name="name" defaultValue={product?.name || ""} required className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="category">Category</label>
                    <input type="text" id="category" name="category" defaultValue={product?.category || ""} required className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="description">Short Description</label>
                    <textarea id="description" name="description" defaultValue={product?.description || ""} rows={2} required className={styles.textarea} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="themeColor">Theme Color (Hex)</label>
                    <input type="text" id="themeColor" name="themeColor" defaultValue={product?.themeColor || "#0070f3"} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="website">Website URL</label>
                    <input type="url" id="website" name="website" defaultValue={product?.website || ""} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="client">Client</label>
                    <input type="text" id="client" name="client" defaultValue={product?.client || "Bharosa Network"} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="challenge">The Challenge</label>
                    <textarea id="challenge" name="challenge" defaultValue={product?.challenge || ""} rows={3} className={styles.textarea} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="solution">The Solution</label>
                    <textarea id="solution" name="solution" defaultValue={product?.solution || ""} rows={3} className={styles.textarea} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="techStack">Tech Stack (comma separated)</label>
                    <input type="text" id="techStack" name="techStack" defaultValue={product?.techStack.join(", ") || ""} className={styles.input} placeholder="React, Node.js, etc." />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="stats">Key Stats (label:value, label:value)</label>
                    <input type="text" id="stats" name="stats" defaultValue={product?.stats.map(s => `${s.label}:${s.value}`).join(", ") || ""} className={styles.input} placeholder="Users:10k, Growth:50%" />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="features">Features (one per line)</label>
                    <textarea id="features" name="features" defaultValue={product?.features.join("\n") || ""} rows={4} className={styles.textarea} />
                </div>

                <div className={styles.actions}>
                    <button type="submit" className={styles.saveBtn}>Save Product</button>
                    <Link href="/admin/products" className={styles.cancelLink}>Cancel</Link>
                </div>
            </form>
        </div>
    );
}
