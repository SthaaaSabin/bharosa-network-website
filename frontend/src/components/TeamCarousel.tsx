"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import styles from './TeamCarousel.module.css';

interface Member {
    id: string | number;
    name: string;
    role: string;
    bio: string;
    image?: string | null;
}

const TeamCarousel = ({ teamMembers: initialMembers }: { teamMembers?: Member[] }) => {
    const TEAM_MEMBERS = initialMembers || [];

    if (TEAM_MEMBERS.length === 0) return null;

    return (
        <div className={styles.showcaseContainer}>
            <div className={styles.header}>
                <h2 className={styles.sectionTitle}>Meet the Team</h2>
            </div>

            <div className={styles.swiperWrapper}>
                <Swiper
                    modules={[Navigation, Pagination, EffectCoverflow, Mousewheel]}
                    effect="coverflow"
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={"auto"}
                    coverflowEffect={{
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    mousewheel={{ forceToAxis: true }}
                    className={styles.teamSwiper}
                >
                    {TEAM_MEMBERS.map((member) => (
                        <SwiperSlide key={member.id} className={styles.swiperSlide}>
                            <div className={styles.detailsCard}>
                                <div
                                    className={styles.memberImage}
                                    style={{
                                        backgroundColor: member.image ? 'transparent' : getAvatar(member.name, member.id),
                                        backgroundImage: member.image ? `url(${member.image})` : 'none',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                >
                                    {!member.image && member.name.charAt(0)}
                                </div>
                                <h3 className={styles.name}>{member.name}</h3>
                                <div className={styles.role}>{member.role}</div>
                                <p className={styles.bio}>{member.bio}</p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

const getAvatar = (name: string, seed: string | number) => {
    const seedNum = typeof seed === 'number' ? seed : seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hue = (seedNum * 137.508) % 360;
    return `hsl(${hue}, 40%, 60%)`;
};

export default TeamCarousel;
