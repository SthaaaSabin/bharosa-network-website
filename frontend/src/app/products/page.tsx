import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductEcosystem from "@/components/ProductEcosystem";
import { JsonDB } from "@/lib/json-db";
import styles from "./products.module.css";

export default async function ProductsPage() {
    const products = await JsonDB.read("products_data", []);

    return (
        <main className={styles.main}>
            <Header />
            <section className={styles.hero}>
                <div className="container">
                    <h1 className={styles.title}>Our Product Ecosystem</h1>
                    <p className={styles.subtitle}>
                        Scalable, secure, and intuitive solutions designed for the digital economy.
                    </p>
                </div>
            </section>

            <ProductEcosystem products={products} />

            <Footer />
        </main>
    );
}
