import { OfficeSpace } from "../types/officeSpace.types";

export const officeSpaces: OfficeSpace[] = [
    {
        id: 1,
        title: 'Jakarta Central Business Hub',
        slug: 'jakarta-central-business-hub',
        price: 15200000,
        duration: '20 Days',
        location: 'Jakarta Pusat',
        rating: 4.5,
        address: 'Jl. MH Thamrin No. 20, Jakarta Pusat',
        image: '/assets/images/thumbnails/thumbnails-1.png',
        images: [
            '/assets/images/thumbnails/thumbnails-details-1.png',
            '/assets/images/thumbnails/thumbnails-details-4.png',
        ],
        tags: ['Popular'],
        about: "A premium office hub in the heart of Jakarta Pusat with modern facilities and easy access to public transport.",
        features: ['Global Event', 'Sustainability', 'High-Speed WiFi', 'Privacy', 'Extra Snacks'],
        isFullyBooked: false,
        salesContacts: [
            {
                name: 'Masayoshi',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-1.png'
            },
            {
                name: 'Fuji Ovina',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
            {
                name: 'Nida Ovina',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
        ]
    },
    {
        id: 2,
        title: 'Bandung Remote Work Lodge',
        slug: 'bandung-remote-work-lodge',
        price: 9800000,
        duration: '15 Days',
        location: 'Bandung',
        rating: 4.8,
        address: 'Jl. Asia Afrika No. 55, Bandung',
        image: '/assets/images/thumbnails/thumbnails-2.png',
        images: [
            '/assets/images/thumbnails/thumbnails-details-3.png',
            '/assets/images/thumbnails/thumbnails-details-4.png',
        ],
        tags: ['Cozy'],
        about: "A cozy lodge-style coworking space in Bandung, perfect for remote workers seeking comfort and creativity.",
        features: ['Mountain View', 'Privacy', 'Free Coffee', 'Community Events'],
        isFullyBooked: false,
        salesContacts: [
            {
                name: 'Sakamoto Taro',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-1.png'
            },
            {
                name: 'Hitomi',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
        ]
    },
    {
        id: 3,
        title: 'South Jakarta Creative Hub',
        slug: 'south-jakarta-creative-hub',
        price: 11250000,
        duration: '18 Days',
        location: 'Jakarta Selatan',
        rating: 4.7,
        address: 'Jl. TB Simatupang No. 88, Jakarta Selatan',
        image: '/assets/images/thumbnails/thumbnails-3.png',
        images: [
            '/assets/images/thumbnails/thumbnails-details-5.png',
            '/assets/images/thumbnails/thumbnails-details-6.png',
        ],
        tags: ['Trending'],
        about: "A modern hub for startups and remote workers with flexible workspaces and networking events.",
        features: ['High-Speed WiFi', 'Event Space', 'Free Coffee', 'Privacy'],
        isFullyBooked: true,
        salesContacts: [
            {
                name: 'Dewi Lestari',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-1.png'
            },
            {
                name: 'Andika Pratama',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
        ]
    },
    {
        id: 4,
        title: 'Bekasi Digital Office Space',
        slug: 'bekasi-digital-office-space',
        price: 8750000,
        duration: '12 Days',
        location: 'Bekasi',
        rating: 4.4,
        address: 'Jl. Ahmad Yani No. 22, Bekasi',
        image: '/assets/images/thumbnails/thumbnails-4.png',
        images: [
            '/assets/images/thumbnails/thumbnails-details-7.png',
            '/assets/images/thumbnails/thumbnails-details-8.png',
        ],
        tags: ['Affordable'],
        about: "Perfect for freelancers and small teams who need affordable yet modern workspace in Bekasi.",
        features: ['Affordable Plans', 'Meeting Rooms', 'Free Snacks'],
        isFullyBooked: false,
        salesContacts: [
            {
                name: 'Rina Kusuma',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-1.png'
            },
            {
                name: 'Hendra Wijaya',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
        ]
    },
    {
        id: 5,
        title: 'Surabaya Techno Park Offices',
        slug: 'surabaya-techno-park-offices',
        price: 13400000,
        duration: '25 Days',
        location: 'Surabaya',
        rating: 4.9,
        address: 'Jl. Raya Darmo No. 101, Surabaya',
        image: '/assets/images/thumbnails/thumbnails-5.png',
        images: [
            '/assets/images/thumbnails/thumbnails-details-9.png',
            '/assets/images/thumbnails/thumbnails-details-10.png',
        ],
        tags: ['Premium'],
        about: "A premium coworking environment designed for startups, corporate teams, and professionals in Surabaya.",
        features: ['Premium Lounge', '24/7 Access', 'Networking', 'High Security'],
        isFullyBooked: false,
        salesContacts: [
            {
                name: 'Farhan Setiawan',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-1.png'
            },
            {
                name: 'Citra Anggraini',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
        ]
    },
    {
        id: 6,
        title: 'Yogyakarta Innovation Hub',
        slug: 'yogyakarta-innovation-hub',
        price: 7600000,
        duration: '10 Days',
        location: 'Yogyakarta',
        rating: 4.6,
        address: 'Jl. Kaliurang KM 5 No. 45, Yogyakarta',
        image: '/assets/images/thumbnails/thumbnails-6.png',
        images: [
            '/assets/images/thumbnails/thumbnails-details-11.png',
            '/assets/images/thumbnails/thumbnails-details-12.png',
        ],
        tags: ['Creative'],
        about: "A cozy and inspiring coworking hub for students, entrepreneurs, and freelancers in Yogyakarta.",
        features: ['Student Friendly', 'Creative Space', 'Community Events', 'Free Tea'],
        isFullyBooked: false,
        salesContacts: [
            {
                name: 'Siti Nurhaliza',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-1.png'
            },
            {
                name: 'Bima Aditya',
                role: 'Sales Manager',
                photo: '/assets/images/photos/photo-2.png'
            },
        ]
    },
];
