import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
    title: 'Contact Us | Vistraa',
    description: 'Get in touch with the Vistraa team for order support, collaborations, or general questions.',
};

export default function ContactPage() {
    return <ContactContent />;
}
