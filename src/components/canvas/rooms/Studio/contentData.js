/**
 * Studio Content Data
 *
 * Every item becomes a screen in the Studio tower.
 * `platform` picks the device shape (tv / monitor / phone) and the label shown when opened.
 * Add `url` to an item to show an "Open Link" button; leave it out and no button is shown.
 */

export const PLATFORM_CONFIG = {
    video: {
        color: '#E8590C',
        accentColor: '#B84300',
        icon: '🎬',
        label: 'Videography',
        shape: 'tv',
    },
    photo: {
        color: '#7B4FD0',
        accentColor: '#5A36A8',
        icon: '📷',
        label: 'Photography',
        shape: 'monitor',
    },
    events: {
        color: '#1F6F78',
        accentColor: '#134A50',
        icon: '🎟',
        label: 'Events',
        shape: 'monitor',
    },
    social: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '💬',
        label: 'Social Media',
        shape: 'phone',
    },
    community: {
        color: '#2F9E44',
        accentColor: '#1E7A31',
        icon: '🤝',
        label: 'Community',
        shape: 'phone',
    },
};

const screen = (name) => ({
    frontTexture: `/textures/studio/screen_${name}.webp`,
    paintedFrontTexture: `/textures/studio/screen_${name}_painted.webp`,
});

export const CONTENT_DATA = [
    {
        id: 'video-001',
        platform: 'video',
        title: 'Videography',
        description: 'Alongside management, I have hands-on experience in videography, capturing events on camera so the people and the moments behind them are remembered.',
        ...screen('video'),
    },
    {
        id: 'photo-001',
        platform: 'photo',
        title: 'Event Photography',
        description: 'I served as a photographer for departmental events at the Institute of Administrative Sciences, covering them from setup to the final group photo.',
        url: 'https://drive.google.com/drive/folders/1hGqeTYBqx9Wr79Rrx3owCinUj8Vbx7ha',
        ...screen('photo'),
    },
    {
        id: 'events-001',
        platform: 'events',
        title: 'Events I Helped Organise',
        description: 'I contributed to organising the IAS International SANPA Conference, TEDx University of the Punjab and a National-Level Media Fest, along with various departmental events.',
        ...screen('events'),
    },
    {
        id: 'social-001',
        platform: 'social',
        title: 'Department Social Media',
        description: 'I managed my department\'s social media page, sharing its events and activities with students and the wider university community.',
        url: 'https://www.instagram.com/beautyofias',
        ...screen('social'),
    },
    {
        id: 'events-002',
        platform: 'events',
        device: 'phone',
        title: 'TEDx University of the Punjab',
        description: 'Part of the team that brought TEDx to the University of the Punjab, an experience in teamwork, coordination and delivering under a deadline.',
        url: 'https://drive.google.com/drive/folders/16-JJQv7A6bICn6UbTIFyIvay6rfsCFvl',
        ...screen('tedx'),
    },
    {
        id: 'community-001',
        platform: 'community',
        title: 'Volunteering',
        description: 'I am actively involved in volunteering and community engagement, because good management starts with showing up for people.',
        ...screen('volunteer'),
    },
];

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
