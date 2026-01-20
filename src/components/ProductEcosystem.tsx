import styles from './ProductEcosystem.module.css';

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    link: string;
}

const products: Product[] = [
    {
        id: '1',
        name: 'Bharosa Pay',
        description: 'Secure, high-volume payment processing infrastructure for marketplaces.',
        category: 'FinTech',
        link: '#'
    },
    {
        id: '2',
        name: 'FleetOS',
        description: 'End-to-end fleet management and logistics optimization platform.',
        category: 'Mobility',
        link: '#'
    },
    {
        id: '3',
        name: 'TrustID',
        description: 'Enterprise-grade digital identity verification and fraud prevention.',
        category: 'Security',
        link: '#'
    },
    {
        id: '4',
        name: 'CommerceConnect',
        description: 'Unified API for multi-channel inventory and order management.',
        category: 'Commerce',
        link: '#'
    },
    {
        id: '5',
        name: 'UrbanPoint',
        description: 'Smart city data integration and visualization for municipal planning.',
        category: 'GovTech',
        link: '#'
    },
    {
        id: '6',
        name: 'MediLink',
        description: 'HIPAA-compliant patient data interoperability layer for healthcare providers.',
        category: 'Healthcare',
        link: '#'
    }
];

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
                        <article key={product.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={styles.category}>{product.category}</span>
                                <h3 className={styles.productName}>{product.name}</h3>
                                <p className={styles.description}>{product.description}</p>
                            </div>
                            <div className={styles.footer}>
                                <a href={product.link} className={styles.link}>
                                    View Product <span>→</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductEcosystem;
