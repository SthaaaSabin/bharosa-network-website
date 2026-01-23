import Link from 'next/link';
import { products } from '../data/products';
import styles from './ProductEcosystem.module.css';

const ProductEcosystem = () => {
    return (
        <section className={styles.section} id="work">
            <div className={styles.container}>
                <header className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Product Ecosystem</h2>
                        <p className={styles.subtitle}>
                            Scalable platforms powering the next generation of digital services.
                        </p>
                    </div>
                </header>

                <div className={styles.grid}>
                    {products.map((product) => (
                        <Link href={`/products/${product.id}`} key={product.id} className={styles.cardLink}>
                            <article className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.category}>{product.category}</span>
                                    <h3 className={styles.productName}>{product.name}</h3>
                                    <p className={styles.description}>{product.description}</p>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductEcosystem;
