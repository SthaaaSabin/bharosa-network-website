"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./AssistantWidget.module.css";
import responsesData from "../data/responses.json";
import routeMapData from "../data/routeMap.json";
import bharosaData from "../data/bharosa_data.json";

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

// Data Casting
const INTENTS: Intent[] = responsesData.intents as Intent[];
const ROUTE_MAP: Record<string, string> = routeMapData;

export default function AssistantWidget() {
    const router = useRouter();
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

        // 1. Check Knowledge Base (bharosa_data.json)
        // Check for Team Members
        for (const member of bharosaData.team) {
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
        for (const intent of INTENTS) {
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
        if (!bestIntent) {
            bestIntent = INTENTS.find(i => i.tag === "fallback") || INTENTS[0];
        }

        // Randomize Response from matched intent
        const randomIndex = Math.floor(Math.random() * bestIntent.responses.length);
        return bestIntent.responses[randomIndex];
    };

    // --- Action Logic ---

    const handleActionClick = (action: Action) => {
        const { type, actionKey } = action;
        let href = ROUTE_MAP[actionKey];

        // Fallback Logic for missing keys in RouteMap
        if (!href) {
            if (actionKey.includes("TEAM")) href = "/#team";
            else if (actionKey.includes("PROJECT")) href = "/#work";
            else if (actionKey.includes("CONTACT")) href = "/#footer";
            else href = "/"; // Default home
        }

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
            {/* Chat Window */}
            {isOpen && (
                <div className={styles.chatWindow}>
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
