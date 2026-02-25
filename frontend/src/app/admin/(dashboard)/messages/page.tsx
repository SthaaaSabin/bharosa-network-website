import styles from "./messages.module.css";
import MessageList from "./MessageList";

export default async function AdminMessagesPage() {
    // Messages require authentication, so in SSR we just provide empty array
    // The client-side MessageList will fetch them with the user's session token
    const messages: any[] = [];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Contact Messages</h1>
                <p className={styles.subtitle}>Recent inquiries from your website.</p>
            </header>

            <MessageList initialMessages={messages} />
        </div>
    );
}
