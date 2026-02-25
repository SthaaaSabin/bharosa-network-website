"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import styles from "./AssistantWidget.module.css";

// Type Definitions
type ActionType = "navigate" | "external";

interface Action {
    label: string;
    type: ActionType;
    actionKey: string;
}

interface Response {
    text: string;
    actions?: Action[];
}

interface Intent {
    tag: string;
    keywords: string[];
    responses: Response[];
}

interface Message {
    id: number;
    text: string;
    sender: "user" | "bot";
    actions?: Action[];
}

export default function AssistantWidget() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [intents, setIntents] = useState<Intent[]>([]);
    const [team, setTeam] = useState<any[]>([]);
    const [company, setCompany] = useState<any>(null);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Hi 👋 I’m Bharosa Assistant. How can I help you?",
            sender: "bot",
        },
    ]);
    const [inputText, setInputText] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [intentsRes, teamRes, companyRes] = await Promise.all([
                    fetch("/api/data/intents"),
                    fetch("/api/data/team_data"),
                    fetch("/api/data/company")
                ]);

                const [intentsData, teamData, companyData] = await Promise.all([
                    intentsRes.ok ? intentsRes.json() : { intents: [] },
                    teamRes.ok ? teamRes.json() : [],
                    companyRes.ok ? companyRes.json() : {}
                ]);

                setIntents(intentsData.intents || []);
                setTeam(teamData || []);
                setCompany(companyData || {});
            } catch (err) {
                console.error("Failed to fetch assistant data from Go backend", err);
            }
        };
        fetchData();
    }, []);

    const toggleOpen = () => setIsOpen(!isOpen);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // --- Text Normalization ---
    const normalizeText = (text: string): string => {
        let normalized = text.toLowerCase();

        // Common shortforms
        const replacements: Record<string, string> = {
            'abt': 'about',
            'btw': 'by the way',
            'rn': 'right now',
            'u': 'you',
            'r': 'are',
            'ur': 'your',
            'pls': 'please',
            'plz': 'please',
            'thx': 'thanks',
            'ty': 'thank you',
            'np': 'no problem',
            'idk': "i don't know",
            'imo': 'in my opinion',
            'fyi': 'for your information',
            'asap': 'as soon as possible',
            'brb': 'be right back'
        };

        // Replace shortforms with full words
        for (const [short, full] of Object.entries(replacements)) {
            const regex = new RegExp(`\\b${short}\\b`, 'gi');
            normalized = normalized.replace(regex, full);
        }

        return normalized;
    };

    // --- Intent Logic ---

    const getBotReply = (text: string): Response => {
        const lowerInput = normalizeText(text);

        // 1. Check Knowledge Base (Prisma data)
        for (const member of team) {
            for (const keyword of member.keywords) {
                if (lowerInput.includes(keyword)) {
                    return {
                        text: `${member.name} is our ${member.role}. ${member.bio}`,
                        actions: [{ label: "View Profile", type: "navigate", actionKey: "NAV_TEAM" }]
                    };
                }
            }
        }

        // Check for Company Info
        if (lowerInput.includes("email") || lowerInput.includes("contact")) {
            // Let generic intent handle this for now, or override here
        }


        // 2. Standard Intent Matching (Existing Logic)
        let bestIntent: Intent | null = null;
        let maxScore = 0;
        let maxKeywordLength = 0;

        // Loop through all intents to find the best match
        for (const intent of intents) {
            if (intent.tag === "fallback") continue; // Skip fallback in scoring

            let score = 0;
            let longestMatch = 0;

            for (const keyword of intent.keywords) {
                if (lowerInput.includes(keyword)) {
                    score++;
                    if (keyword.length > longestMatch) {
                        longestMatch = keyword.length;
                    }
                }
            }

            // Scoring Logic: Prioritize most hits, then longest keyword
            if (score > 0) {
                if (score > maxScore) {
                    maxScore = score;
                    maxKeywordLength = longestMatch;
                    bestIntent = intent;
                } else if (score === maxScore) {
                    if (longestMatch > maxKeywordLength) {
                        maxKeywordLength = longestMatch;
                        bestIntent = intent;
                    }
                }
            }
        }

        // Use Fallback if no match found
        if (!bestIntent && intents && intents.length > 0) {
            bestIntent = intents.find(i => i.tag === "fallback") || intents[0];
        }

        if (!bestIntent) {
            return { text: "I'm still loading my knowledge base. Please try again in a moment!" };
        }

        // Randomize Response from matched intent
        const responses = bestIntent.responses || [];
        if (responses.length === 0) {
            return { text: "I understand what you're asking, but I don't have a specific response prepared for that yet." };
        }
        const randomIndex = Math.floor(Math.random() * responses.length);
        return responses[randomIndex];
    };

    // --- Action Logic ---

    const handleActionClick = (action: Action) => {
        const { type, actionKey } = action;
        let href = "";

        // Fallback Logic for missing keys in RouteMap
        if (actionKey.includes("TEAM")) href = "/#team";
        else if (actionKey.includes("EXPERTISE")) href = "/#expertise";
        else if (actionKey.includes("PROJECT")) {
            const id = actionKey.split("_").pop();
            href = id && !isNaN(Number(id)) ? `/products/${id}` : "/#work";
        }
        else if (actionKey.includes("CONTACT")) href = "/#footer";
        else if (actionKey === "NAV_KASHREE") href = "https://kashree.com"; // Example external
        else href = "/"; // Default home

        if (type === "external") {
            window.open(href, "_blank");
        } else {
            router.push(href);
            // Optional: Close widget on navigation if on mobile or distracting
            // setIsOpen(false); 
        }
    };

    // --- Event Handlers ---

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputText.trim()) return;

        // 1. Add User Message
        const userMsg: Message = {
            id: Date.now(),
            text: inputText,
            sender: "user",
        };

        setMessages((prev) => [...prev, userMsg]);
        const currentInput = inputText;
        setInputText("");

        // 2. Process Bot Response
        setTimeout(() => {
            const reply = getBotReply(currentInput);
            const botMsg: Message = {
                id: Date.now() + 1,
                text: reply.text,
                sender: "bot",
                actions: reply.actions
            };
            setMessages((prev) => [...prev, botMsg]);
        }, 600);
    };

    return (
        <div className={styles.container}>
            <AnimatePresence>
                {/* Chat Window */}
                {isOpen && (
                    <motion.div
                        className={styles.chatWindow}
                        initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: 'bottom right' }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <div className={styles.header}>
                            <div>
                                <div className={styles.headerTitle}>Bharosa Assistant</div>
                                <div className={styles.headerSubtitle}>
                                    Ask about our team, projects, or services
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
                                    className={`${styles.message} ${msg.sender === "user" ? styles.userMessage : styles.botMessage}`}
                                >
                                    {msg.text}

                                    {/* Action Chips */}
                                    {msg.actions && msg.actions.length > 0 && (
                                        <div className={styles.actionButtons}>
                                            {msg.actions.map((action, idx) => (
                                                <button
                                                    key={idx}
                                                    className={styles.actionButton}
                                                    onClick={() => handleActionClick(action)}
                                                >
                                                    {action.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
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
                    </motion.div>
                )}

                {/* Floating Action Button */}
                {!isOpen && (
                    <motion.button
                        key="fab"
                        onClick={toggleOpen}
                        className={styles.fab}
                        aria-label="Open support chat"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className={styles.fabIcon}
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                        </svg>
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
