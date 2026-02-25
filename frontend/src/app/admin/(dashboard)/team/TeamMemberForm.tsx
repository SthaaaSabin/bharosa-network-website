"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import { JsonDB } from "@/lib/json-db";
import TeamCarousel from "@/components/TeamCarousel";
import styles from "./team.module.css";

interface Member {
    id: string | number;
    name: string;
    role: string;
    bio: string;
    image?: string | null;
}

export default function TeamMemberForm({
    initialMember,
    isEdit = false
}: {
    initialMember?: Member,
    isEdit?: boolean
}) {

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Live Preview State
    const [previewData, setPreviewData] = useState<Member>({
        id: initialMember?.id || 'preview',
        name: initialMember?.name || "Member Name",
        role: initialMember?.role || "Position / Role",
        bio: initialMember?.bio || "Short biography about the team member...",
        image: initialMember?.image || null
    });

    const [imagePreview, setImagePreview] = useState<string | null>(initialMember?.image || null);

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
            const file = formData.get("image") as File;
            let imageUrl = formData.get("current_image") as string;

            // 1. Handle Upload if file present
            if (file && file.size > 0) {
                const uploadData = new FormData();
                uploadData.append("file", file);

                const response = await fetch("/api/upload?category=team", {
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
            const memberData: Member = {
                id: isEdit ? (initialMember?.id as string | number) : Date.now(),
                name: formData.get("name") as string,
                role: formData.get("role") as string,
                bio: formData.get("bio") as string,
                image: imageUrl
            };



            if (isEdit) {
                // Update existing member in the array
                await JsonDB.update<Member[]>("team_data", [], async (members) => {
                    return members.map(m => m.id === initialMember?.id ? memberData : m);
                });
            } else {
                // Append new member
                await JsonDB.update<Member[]>("team_data", [], async (members) => {
                    return [...members, memberData];
                });
            }

            router.push("/admin/team");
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

                <input type="hidden" name="current_image" defaultValue={initialMember?.image || ""} />

                <div className={styles.formGroup}>
                    <label htmlFor="image">Profile Image</label>
                    {imagePreview && (
                        <div className={styles.currentImage}>
                            <img src={imagePreview} alt="Preview" style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: '50%', marginBottom: 10 }} />
                        </div>
                    )}
                    <input type="file" id="image" name="image" accept="image/*" onChange={handleFileChange} className={styles.input} disabled={loading} />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        defaultValue={initialMember?.name}
                        onChange={handleInputChange}
                        required
                        className={styles.input}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="role">Role / Position</label>
                    <input
                        type="text"
                        id="role"
                        name="role"
                        defaultValue={initialMember?.role}
                        onChange={handleInputChange}
                        required
                        className={styles.input}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="bio">Biography</label>
                    <textarea
                        id="bio"
                        name="bio"
                        defaultValue={initialMember?.bio}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className={styles.textarea}
                        disabled={loading}
                    />
                </div>

                <div className={styles.actions}>
                    <button type="submit" className={styles.saveBtn} disabled={loading}>
                        {loading ? "Saving..." : (isEdit ? "Update Member" : "Add Member")}
                    </button>
                    <button type="button" onClick={() => router.back()} className={styles.cancelBtn} disabled={loading}>
                        Cancel
                    </button>
                </div>
            </form>

            <div className={styles.previewSection}>
                <h3 className={styles.previewTitle}>Live Team Card Preview</h3>
                <div className={styles.previewCard}>
                    <TeamCarousel teamMembers={[previewData]} />
                </div>
            </div>
        </div>
    );
}
