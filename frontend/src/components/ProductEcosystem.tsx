"use client";

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './ProductEcosystem.module.css';

interface Product {
    id: string | number;
    name: string;
    description: string;
    category: string;
}

const ProductEcosystem = ({ products: initialProducts }: { products?: Product[] }) => {
    const displayProducts = initialProducts || [];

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

                <div className={styles.sliderWrapper}>
                    <Swiper
                        modules={[Navigation, Pagination, Mousewheel]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        mousewheel={{ forceToAxis: true }}
                        breakpoints={{
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className={styles.swiper}
                    >
                        {displayProducts.map((product) => (
                            <SwiperSlide key={product.id}>
                                <Link href={`/products/${product.id}`} className={styles.cardLink}>
                                    <article className={styles.card}>
                                        <div className={styles.cardHeader}>
                                            <span className={styles.category}>{product.category}</span>
                                            <h3 className={styles.productName}>{product.name}</h3>
                                            <p className={styles.description}>{product.description}</p>
                                        </div>
                                    </article>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default ProductEcosystem;
