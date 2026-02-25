"use client";

import { useState, useEffect } from "react";

import styles from "./messages.module.css";

interface Message {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    timestamp: string;
    status: string;
}

export default function MessageList({ initialMessages }: { initialMessages: Message[] }) {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [loading, setLoading] = useState(false);


    // Fetch messages from Go backend on mount
    useEffect(() => {
        const fetchMessages = async () => {
            setLoading(true);
            try {
                const response = await fetch("/api/messages");

                if (response.ok) {
                    const data = await response.json();
                    setMessages(data);
                }
            } catch (err) {
                console.error("Failed to fetch messages:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, []);

    const deleteMessage = async (id: string) => {
        if (!confirm("Are you sure you want to delete this message?")) return;

        try {
            const response = await fetch(`/api/messages?id=${id}`, {
                method: "DELETE",

            });

            if (response.ok) {
                setMessages(messages.filter(m => m.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete message", error);
        }
    };

    if (loading) {
        return <div className={styles.empty}>Loading messages...</div>;
    }

    return (
        <div className={styles.list}>
            {messages.length === 0 ? (
                <div className={styles.empty}>No messages found.</div>
            ) : (
                messages.map((m) => (
                    <div key={m.id} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <h3>{m.subject}</h3>
                            <span className={styles.date}>{new Date(m.timestamp).toLocaleString()}</span>
                        </div>
                        <div className={styles.meta}>
                            <strong>{m.name}</strong> &lt;{m.email}&gt;
                        </div>
                        <p className={styles.body}>{m.message}</p>
                        <div className={styles.actions}>
                            <button
                                onClick={() => deleteMessage(m.id)}
                                className={styles.deleteBtn}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
