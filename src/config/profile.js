/**
 * Single source of truth for the person this portfolio belongs to.
 * Fill in the empty strings once the client supplies them; nothing else needs to change.
 */
export const PROFILE = {
    fullName: 'Muhammad Shehroze',
    shortName: 'SHEHROZE',
    role: 'Event Management',
    degree: 'BS Management Sciences',
    institute: 'Institute of Administrative Sciences (IAS)',
    university: 'University of the Punjab',
    city: 'Lahore',
    siteUrl: '', // TODO(client): final domain, e.g. https://example.com
    email: 'faizshehroze@gmail.com',
    whatsapp: '923104535409', // international format, digits only
    links: {
        linkedin: 'https://www.linkedin.com/in/shehroze-faiz-900425326',
        instagram: 'https://www.instagram.com/shozidotcom',
        drive: '', // TODO(client): Google Drive folder link: adds a DRIVE sign in Contact and the SEE MORE button on every project card
        facebook: '', // optional: the Facebook barrel appears once this is filled in
    },
};

/** Opens a profile link in a new tab; does nothing while the link is still empty. */
export const openProfileLink = (key) => {
    const url = PROFILE.links[key];
    if (url) window.open(url, '_blank', 'noopener');
};
