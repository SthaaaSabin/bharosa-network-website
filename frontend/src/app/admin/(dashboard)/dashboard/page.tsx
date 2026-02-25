import { JsonDB } from "@/lib/json-db";
import styles from "./dashboard.module.css";

export default async function DashboardPage() {
    const team = await JsonDB.read<any[]>("team_data", []);
    const products = await JsonDB.read<any[]>("products_data", []);
    const expertise = await JsonDB.read<any[]>("expertise", []);
    const intentsData = await JsonDB.read<{ intents: any[] }>("intents", { intents: [] });

    const stats = [
        { label: "Team Members", value: team.length, link: "/admin/team" },
        { label: "Products", value: products.length, link: "/admin/products" },
        { label: "Expertise Areas", value: expertise.length, link: "/admin/expertise" },
        { label: "AI Intents", value: intentsData.intents.length, link: "/admin/assistant" },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Admin Dashboard</h1>
                <p className={styles.subtitle}>Welcome back! Here's an overview of your website content.</p>
            </header>

            <div className={styles.statsGrid}>
                {stats.map((stat) => (
                    <div key={stat.label} className={stat.label === "Products" || stat.label === "Expertise Areas" || stat.label === "AI Intents" ? styles.statCard : styles.statCard}>
                        <div className={styles.statValue}>{stat.value}</div>
                        <div className={styles.statLabel}>{stat.label}</div>
                        <a href={stat.link} className={styles.statLink}>Manage →</a>
                    </div>
                ))}
            </div>

            <div className={styles.recentActivity}>
                <h2 className={styles.sectionTitle}>System Status</h2>
                <div className={styles.statusBox}>
                    <div className={styles.statusItem}>
                        <span>Storage Engine</span>
                        <span className={styles.statusOnline}>JSON File System</span>
                    </div>
                    <div className={styles.statusItem}>
                        <span>Data Integrity</span>
                        <span className={styles.statusOnline}>Synchronized</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
