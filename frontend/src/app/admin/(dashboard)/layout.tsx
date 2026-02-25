
import { redirect } from "next/navigation";
import Link from "next/link";
import styles from "./layout.module.css";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {


    return (
        <div className={styles.adminLayout}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h2>Bharosa Admin</h2>
                </div>
                <nav className={styles.nav}>
                    <Link href="/admin/dashboard" className={styles.navItem}>Dashboard</Link>
                    <Link href="/admin/hero" className={styles.navItem}>Hero Section</Link>
                    <Link href="/admin/expertise" className={styles.navItem}>Expertise</Link>
                    <Link href="/admin/team" className={styles.navItem}>Team</Link>
                    <Link href="/admin/products" className={styles.navItem}>Products</Link>
                    <Link href="/admin/messages" className={styles.navItem}>Messages</Link>
                    <Link href="/admin/assistant" className={styles.navItem}>Assistant</Link>
                </nav>
                <div className={styles.sidebarFooter}>
                    <a href="/api/logout" className={styles.logoutBtn}>Logout</a>
                </div>

            </aside>
            <main className={styles.mainContent}>
                {children}
            </main>
        </div>
    );
}
