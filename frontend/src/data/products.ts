export interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    link: string;
    logo?: string; // Path to logo image
    // Case Study Fields
    client?: string;
    timeline?: string;
    role?: string;
    challenge?: string;
    solution?: string;
    techStack?: string[];
    stats?: { label: string; value: string }[];
    fullDescription?: string;
    features?: string[];
    website?: string;
    themeColor?: string; // Brand color for the circle
}

export const products: Product[] = [
    {
        id: '1',
        name: 'E-sawari',
        description: 'Smart mobility platform connecting riders with drivers across Nepal.',
        category: 'Mobility',
        link: '/products/1',
        themeColor: '#5A8C6B', // Sawari Green
        website: 'https://esawari.com/',
        client: 'Bharosa Network Pvt Ltd',
        timeline: '10 Months',
        role: 'Full-Stack Development, Mobile App Development',
        challenge: 'Nepal needed a reliable, locally-optimized ride-hailing platform that could handle specific local challenges like unmapped roads, distinct traffic patterns, and cash-dominant payments.',
        solution: 'We built E-sawari as a localized mobility ecosystem. It features offline-first driver apps, smart landmark-based navigation, and a dual payment system (Cash+Digital). The platform handles thousands of concurrent rides with real-time tracking.',
        techStack: ['React Native', 'Node.js', 'MongoDB', 'Socket.io', 'Google Maps API', 'Khalti'],
        stats: [
            { label: 'Active Riders', value: '50k+' },
            { label: 'Daily Rides', value: '5k+' },
            { label: 'Driver Earnings', value: '+40%' }
        ],
        features: [
            'Real-time Ride Tracking',
            'Landmark-based Navigation',
            'Cash & Digital Payments',
            'Emergency Safety SOS'
        ]
    },
    {
        id: '2',
        name: 'Utpadak',
        description: 'Digital marketplace connecting farmers directly with consumers and retailers.',
        category: 'AgriTech',
        link: '/products/2',
        themeColor: '#3B82F6', // Blue
        website: 'https://utpadak.com/',
        client: 'Bharosa Network Pvt Ltd',
        timeline: '8 Months',
        role: 'Platform Development, Supply Chain Integration',
        challenge: 'Farmers in rural Nepal lost significant value to middlemen and lacked access to wider markets. Supply chains were inefficient, leading to high wastage of perishable goods.',
        solution: 'Utpadak bridges the gap by creating a direct farmer-to-buyer marketplace. Farmers list produce with transparent pricing. We integrated a logistics network for collection and delivery, ensuring fresh produce reaches markets efficiently.',
        techStack: ['Next.js', 'PostgreSQL', 'AWS', 'eSewa API', 'Flutter'],
        stats: [
            { label: 'Farmer Income', value: '+35%' },
            { label: 'Wastage Reduced', value: '60%' },
            { label: 'Active Farmers', value: '2,000+' }
        ],
        features: [
            'Direct Market Access',
            'Real-time Price Discovery',
            'Integrated Logistics',
            'Digital Payment Settlements'
        ]
    },
    {
        id: '3',
        name: 'Gharsacho',
        description: 'Comprehensive digital rental management system for landlords and tenants.',
        category: 'PropTech',
        link: '/products/3',
        themeColor: '#F59E0B', // Orange
        website: 'https://gharsacho.com/',
        client: 'Bharosa Network Pvt Ltd',
        timeline: '6 Months',
        role: 'SaaS Development, UI/UX Design',
        challenge: 'Rental management in Nepal was manually driven, relying on paper ledgers and verbal agreements. Landlords struggled with payment tracking, while tenants lacked verifiable rental history.',
        solution: 'Gharsacho digitizes the entire rental lifecycle. It manages digital agreements, automates rent invoicing, tracks payments, and handles maintenance requests. It creates a trustworthy ecosystem for both landlords and tenants.',
        techStack: ['React', 'Node.js', 'PostgreSQL', 'Cloudinary', 'SMS Gateway'],
        stats: [
            { label: 'Properties Managed', value: '500+' },
            { label: 'Rent Collection', value: '98%' },
            { label: 'Admin Time Saved', value: '10hrs/mo' }
        ],
        features: [
            'Automated Invoicing',
            'Digital Lease Agreements',
            'Payment Tracking',
            'Maintenance Ticketing'
        ]
    },


    {
        id: '5',
        name: 'Reban Nepal',
        description: 'Official digital platform for the Restaurant and Bar Association Nepal.',
        category: 'Association Platform',
        link: '/products/5',
        themeColor: '#8B5CF6', // Purple
        website: 'https://rebannepal.com/',
        client: 'Bharosa Network Pvt Ltd',
        timeline: 'In Progress',
        role: 'Portal Development, Membership System',
        challenge: 'REBAN needed a unified digital presence to manage its widely distributed membership, coordinate industry events, and promote culinary tourism standards across Nepal.',
        solution: 'We developed a comprehensive association portal. It features a member directory, event management system for festivals, news portal for industry updates, and a resource center for compliance and standards.',
        techStack: ['Next.js', 'Sanity CMS', 'Vercel', 'Stripe', 'Tailwind CSS'],
        stats: [
            { label: 'Member Restaurants', value: '1,200+' },
            { label: 'Events Organized', value: '50+' },
            { label: 'Digital Engagement', value: '+200%' }
        ],
        features: [
            'Digital Member Directory',
            'Event & Festival Management',
            'Industry News & Resources',
            'Membership Renewal Portal'
        ]
    },
    {
        id: '6',
        name: 'Moletole',
        description: 'Smart negotiation and dynamic pricing marketplace for local businesses.',
        category: 'Marketplace',
        link: '/products/6',
        themeColor: '#D4B59E', // Darker Peachy Beige
        website: 'https://moletole.com/',
        client: 'Bharosa Network Pvt Ltd',
        timeline: '10 Months',
        role: 'Platform Development',
        challenge: 'Fixed-price e-commerce does not capture the vibrant bargaining culture of local markets. Buyers and sellers needed a digital space that allows for real-time negotiation and fair price discovery.',
        solution: 'Moletole enables dynamic pricing through a real-time bidding and bargaining engine. It empowers users to negotiate deals on products and services, bridging the gap between traditional commerce and digital convenience.',
        techStack: ['Next.js', 'Socket.io', 'PostgreSQL', 'Redis'],
        stats: [
            { label: 'Active Users', value: '10k+' },
            { label: 'Deals Closed', value: '25k+' },
            { label: 'Avg Savings', value: '15%' }
        ],
        features: [
            'Real-time Bargaining Engine',
            'Dynamic Pricing Models',
            'Merchant Dashboard',
            'Secure Escrow Payments'
        ]
    },
    {
        id: '7',
        name: 'Hamro Food',
        description: 'Hyper-local food delivery connecting authentic kitchens with hungry customers.',
        category: 'FoodTech',
        link: '/products/7',
        themeColor: '#EF4444', // Red
        website: 'https://hamrofood.com/',
        client: 'Bharosa Network Pvt Ltd',
        timeline: '12 Months',
        role: 'Full-Stack Solution',
        challenge: 'Existing food delivery platforms focused only on major restaurant chains, ignoring local authentic eateries. Customers missed out on home-style meals and local delicacies.',
        solution: 'Hamro Food focuses on onboarding local kitchens and authentic eateries. Our optimized logistics algorithm ensures hot and fresh delivery while supporting small food businesses with a dedicated growth platform.',
        techStack: ['React Native', 'Node.js', 'MongoDB', 'Google Maps Platform'],
        stats: [
            { label: 'Partner Kitchens', value: '300+' },
            { label: 'Daily Orders', value: '1.5k+' },
            { label: 'Delivery Time', value: '<35m' }
        ],
        features: [
            'Hyper-local Discovery',
            'Live Order Tracking',
            'Kitchen Dashboard',
            'Rider Logistics App'
        ]
    }
];
