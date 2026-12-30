import React from 'react';
import LegalLayout from './LegalLayout';

const policies = [
    {
        title: "Information We Do Not Collect",
        content: "You do not need an account to use FlexiFile. We do not track you across ad networks, and we do not read, index, or mine the contents of uploaded files."
    },
    {
        title: "Temporary File Handling",
        content: "Uploaded files are stored on temporary server disk for up to 30 minutes so you have time to download the converted output. After 30 minutes, both the original and converted files are deleted automatically."
    },
    {
        title: "Newsletter Subscriptions",
        content: "If you subscribe to release updates, your email address is sent through our backend to our email provider. We never sell, rent, or share subscriber addresses."
    },
    {
        title: "No Ads or Ad Trackers",
        content: "FlexiFile runs without ads. We do not load third-party ad networks, social pixels, or cross-site tracking scripts."
    }
];

const PrivacyPage = () => (
    <LegalLayout
        title="Privacy Policy"
        intro="Your files stay yours. FlexiFile collects as little data as possible."
        meta={["Version 1.0", "Updated Dec 1, 2025"]}
        items={policies}
    />
);

export default PrivacyPage;
