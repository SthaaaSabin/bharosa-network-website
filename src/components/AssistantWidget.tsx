"use client";

import React, { useState, useRef, useEffect } from "react";
import styles from "./AssistantWidget.module.css";

type Message = {
    id: number;
    text: string;
    sender: "user" | "bot";
};

const CANNED_RESPONSES = [
    "Bharosa Network builds multiple digital platforms across industries.",
    "Our products include mobility, commerce, and enterprise systems.",
    "For partnerships, please use the contact section.",
    "I'm just a prototype resident in the browser, but I'm learning fast!",
    "That's a great question about our enterprise capabilities.",
];

export default function AssistantWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Hi 👋 I’m Bharosa Assistant. How can I help you?",
            sender: "bot",
        },
    ]);
    const [inputText, setInputText] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const toggleOpen = () => setIsOpen(!isOpen);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputText.trim()) return;

        // Add User Message
        const userMsg: Message = {
            id: Date.now(),
            text: inputText,
            sender: "user",
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputText("");

        // Simulate Bot Response
        setTimeout(() => {
            const randomResponse =
                CANNED_RESPONSES[Math.floor(Math.random() * CANNED_RESPONSES.length)];
            const botMsg: Message = {
                id: Date.now() + 1,
                text: randomResponse,
                sender: "bot",
            };
            setMessages((prev) => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div className={styles.container}>
            {/* Chat Window */}
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <div>
                            <div className={styles.headerTitle}>Bharosa Assistant</div>
                            <div className={styles.headerSubtitle}>
                                Ask anything about our platforms
                            </div>
                        </div>
                        <button
                            onClick={toggleOpen}
                            className={styles.closeButton}
                            aria-label="Close chat"
                        >
                            &times;
                        </button>
                    </div>

                    <div className={styles.messages}>
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`${styles.message} ${msg.sender === "user" ? styles.userMessage : styles.botMessage
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className={styles.inputArea} onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Type a message..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                        />
                        <button type="submit" className={styles.sendButton}>
                            <svg
                                viewBox="0 0 24 24"
                                className={styles.sendIcon}
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                            </svg>
                        </button>
                    </form>
                </div>
            )}

            {/* Floating Action Button */}
            {!isOpen && (
                <button
                    onClick={toggleOpen}
                    className={styles.fab}
                    aria-label="Open support chat"
                >
                    <svg
                        viewBox="0 0 24 24"
                        className={styles.fabIcon}
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                    </svg>
                </button>
            )}
        </div>
    );
}
