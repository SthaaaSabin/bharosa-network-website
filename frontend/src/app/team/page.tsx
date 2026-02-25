import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TeamCarousel from "@/components/TeamCarousel";
import { JsonDB } from "@/lib/json-db";
import styles from "./team.module.css";

export default async function TeamPage() {
    const team = await JsonDB.read("team_data", []);

    return (
        <main className={styles.main}>
            <Header />
            <section className={styles.hero}>
                <div className="container">
                    <h1 className={styles.title}>The Minds Behind Bharosa</h1>
                    <p className={styles.subtitle}>
                        A collective of architects, engineers, and visionaries building the future of infrastructure.
                    </p>
                </div>
            </section>

            <section className={styles.teamSection}>
                <TeamCarousel teamMembers={team} />
            </section>

            <Footer />
        </main>
    );
}
