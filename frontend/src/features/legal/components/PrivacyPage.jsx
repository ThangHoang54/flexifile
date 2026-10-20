import React from 'react';
import LegalLayout from './LegalLayout';

const policies = [
    {
        title: "Information We Do Not Collect",
        content: "Unlike traditional web services, we do not require you to create an account, we do not track your IP address across third party ad networks, and we strictly do not read, analyze, or mine the contents of the files you upload to our servers."
    },
    {
        title: "Ephemeral File Handling",
        content: "When you upload a file for conversion, it is securely transmitted to our backend. The file exists on our temporary server disks for a maximum of 30 minutes to allow you time to download the converted output. After this exact window, the original and converted files are permanently deleted via automated system processes."
    },
    {
        title: "Newsletter Subscriptions",
        content: "If you choose to subscribe to our newsletter, your email address is securely proxied through our backend and stored safely with our email provider. We will never sell, rent, or distribute your email address to third parties."
    },
    {
        title: "Zero Ads & Zero Trackers",
        content: "FlexiFile is completely free of ads. We do not integrate third party advertising trackers, social media pixels, or invasive analytics scripts into our frontend application."
    }
];

const PrivacyPage = () => (
    <LegalLayout
        title="Privacy Policy"
        intro="We believe your data is yours. FlexiFile was built on the principle of minimal data collection."
        meta={["Version 1.0", "Updated Dec 1, 2025"]}
        items={policies}
    />
);

export default PrivacyPage;
