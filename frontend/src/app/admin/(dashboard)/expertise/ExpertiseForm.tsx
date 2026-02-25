"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import { JsonDB } from "@/lib/json-db";
import Capability from "@/components/Capability";
import Link from "next/link";
import styles from "./expertise.module.css";

interface ExpertiseArea {
    title: string;
    description: string;
    color: string;
    image: string;
    order: number;
}

export default function ExpertiseForm({
    initialArea,
    isEdit = false
}: {
    initialArea?: ExpertiseArea,
    isEdit?: boolean
}) {

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Live Preview State
    const [previewData, setPreviewData] = useState<ExpertiseArea>({
        title: initialArea?.title || "Capability Title",
        description: initialArea?.description || "Description of expertise...",
        color: initialArea?.color || "#0070f3",
        image: initialArea?.image || "",
        order: initialArea?.order || 0
    });

    const [imagePreview, setImagePreview] = useState<string | null>(initialArea?.image || null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPreviewData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setImagePreview(url);
            setPreviewData(prev => ({ ...prev, image: url }));
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const formData = new FormData(e.currentTarget);
            const file = formData.get("image_file") as File;
            let imageUrl = formData.get("current_image") as string;

            // 1. Handle Upload if file present
            if (file && file.size > 0) {
                const uploadData = new FormData();
                uploadData.append("file", file);

                const response = await fetch("/api/upload?category=expertise", {
                    method: "POST",
                    body: uploadData
                });

                if (response.ok) {
                    const result = await response.json();
                    imageUrl = result.url;
                } else {
                    const text = await response.text();
                    throw new Error(`Upload failed: ${text}`);
                }
            }

            // 2. Prepare Data
            const title = formData.get("title") as string;
            const description = formData.get("description") as string;
            const color = formData.get("color") as string;
            const originalTitle = formData.get("originalTitle") as string;



            await JsonDB.update<ExpertiseArea[]>("expertise", [], async (areas) => {
                const isNew = !originalTitle;

                // Clean Slate Logic: If we have prefilled placeholders and this is the first real edit/add
                const isPlaceholder = areas.some(a => a.title === "Mobility Infrastructure");
                if (isNew && isPlaceholder) {
                    return [{
                        title,
                        description,
                        color: color || "#0070f3",
                        image: imageUrl || "",
                        order: 0
                    }];
                }

                if (isNew) {
                    return [...areas, {
                        title,
                        description,
                        color: color || "#0070f3",
                        image: imageUrl || "",
                        order: areas.length
                    }];
                } else {
                    return areas.map(a => a.title === originalTitle ? {
                        ...a,
                        title,
                        description,
                        color: color || a.color,
                        image: imageUrl || a.image
                    } : a);
                }
            });

            router.push("/admin/expertise");
            router.refresh();
        } catch (err: any) {
            console.error("Operation failed:", err);
            setError(err.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.formLayout}>
            <form onSubmit={handleSubmit} className={styles.form}>
                {error && <div className={styles.error}>{error}</div>}

                <input type="hidden" name="originalTitle" value={initialArea?.title || ""} />
                <input type="hidden" name="current_image" value={initialArea?.image || ""} />

                <div className={styles.formGroup}>
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        defaultValue={initialArea?.title || ""}
                        onChange={handleInputChange}
                        required
                        className={styles.input}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="image_file">Icon / Image</label>
                    {imagePreview && (
                        <div className={styles.currentImage}>
                            <img src={imagePreview} alt="Preview" style={{ width: 64, height: 64, objectFit: 'contain', marginBottom: 10 }} />
                        </div>
                    )}
                    <input
                        type="file"
                        id="image_file"
                        name="image_file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className={styles.input}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        defaultValue={initialArea?.description || ""}
                        onChange={handleInputChange}
                        rows={4}
                        required
                        className={styles.textarea}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="color">Theme Color (Hex)</label>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <input
                            type="text"
                            id="color"
                            name="color"
                            defaultValue={initialArea?.color || "#0070f3"}
                            onChange={handleInputChange}
                            placeholder="#0070f3"
                            className={styles.input}
                            disabled={loading}
                        />
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '4px',
                            backgroundColor: previewData.color,
                            border: '1px solid #ddd'
                        }} />
                    </div>
                </div>

                <div className={styles.actions}>
                    <button type="submit" className={styles.saveBtn} disabled={loading}>
                        {loading ? "Saving..." : "Save Expertise"}
                    </button>
                    <Link href="/admin/expertise" className={styles.cancelLink}>Cancel</Link>
                </div>
            </form>

            <div className={styles.previewSection}>
                <h3 className={styles.previewTitle}>Live Component Preview</h3>
                <div className={styles.previewCard}>
                    {/* We use the actual Capability component but pass our current state as the ONLY item */}
                    <Capability expertiseData={[{
                        id: 'preview',
                        title: previewData.title,
                        description: previewData.description,
                        color: previewData.color,
                        image: previewData.image
                    }]} />
                </div>
            </div>
        </div>
    );
}
