"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import { JsonDB } from "@/lib/json-db";
import HeroComponent from "@/components/Hero";
import styles from "./hero.module.css";

interface Hero {
    badge: string;
    title: string;
    subtitle: string;
    primaryBtnText: string;
    secondaryBtnText: string;
    image?: string;
}

const DEFAULT_HERO: Hero = {
    badge: "Global Technology Infrastructure",
    title: "Powering the Digital Economy",
    subtitle: "Bharosa Network architects the platforms that drive mobility, commerce, and enterprise efficiency at scale.",
    primaryBtnText: "Partner With Us",
    secondaryBtnText: "Explore Solutions",
    image: ""
};

export default function HeroAdminForm({ initialHero }: { initialHero: Hero }) {

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Live Preview State
    const [previewData, setPreviewData] = useState<Hero>(initialHero || DEFAULT_HERO);
    const [imagePreview, setImagePreview] = useState<string | null>(initialHero.image || null);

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
            const file = formData.get("hero_image") as File;
            let imageUrl = formData.get("current_image") as string;

            // 1. Handle Upload if file present
            if (file && file.size > 0) {
                const uploadData = new FormData();
                uploadData.append("file", file);

                const response = await fetch("/api/upload?category=hero", {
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

            // 2. Save Data directly to Go via JsonDB
            const heroData: Hero = {
                ...DEFAULT_HERO,
                badge: formData.get("badge") as string,
                title: formData.get("title") as string,
                subtitle: formData.get("subtitle") as string,
                image: imageUrl
            };

            await JsonDB.write("hero", heroData);

            router.refresh();
            alert("Hero section updated successfully!");
        } catch (err: any) {
            console.error("Update failed:", err);
            setError(err.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.formLayout}>
            <form onSubmit={handleSubmit} className={styles.form}>
                {error && <div className={styles.error}>{error}</div>}

                <input type="hidden" name="current_image" defaultValue={initialHero.image || ""} />

                <div className={styles.formGroup}>
                    <label htmlFor="hero_image">Hero Image</label>
                    {imagePreview && (
                        <div className={styles.currentImage}>
                            <img src={imagePreview} alt="Preview" style={{ width: 200, height: 100, objectFit: 'cover', borderRadius: 8, marginBottom: 10 }} />
                        </div>
                    )}
                    <input type="file" id="hero_image" name="hero_image" accept="image/*" onChange={handleFileChange} className={styles.input} disabled={loading} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="badge">Badge Text</label>
                    <input
                        type="text"
                        id="badge"
                        name="badge"
                        defaultValue={initialHero.badge}
                        onChange={handleInputChange}
                        className={styles.input}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="title">Main Title</label>
                    <textarea
                        id="title"
                        name="title"
                        defaultValue={initialHero.title}
                        onChange={handleInputChange}
                        rows={2}
                        className={styles.textarea}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="subtitle">Subtitle / Description</label>
                    <textarea
                        id="subtitle"
                        name="subtitle"
                        defaultValue={initialHero.subtitle}
                        onChange={handleInputChange}
                        rows={4}
                        className={styles.textarea}
                        disabled={loading}
                    />
                </div>

                <button type="submit" className={styles.saveBtn} disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </form>

            <div className={styles.previewSection}>
                <h3 className={styles.previewTitle}>Live Hero Preview</h3>
                <div className={styles.previewCard}>
                    <HeroComponent data={{
                        badge: previewData.badge,
                        title: previewData.title,
                        subtitle: previewData.subtitle
                    }} />
                </div>
            </div>
        </div>
    );
}
