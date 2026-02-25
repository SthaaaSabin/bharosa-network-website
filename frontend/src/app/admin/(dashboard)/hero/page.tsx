import { JsonDB } from "@/lib/json-db";
import styles from "./hero.module.css";
import HeroAdminForm from "./HeroAdminForm";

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

export default async function HeroAdminPage() {
    const hero = await JsonDB.read<Hero>("hero", DEFAULT_HERO);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Manage Hero Section</h1>
            <HeroAdminForm initialHero={hero} />
        </div>
    );
}
