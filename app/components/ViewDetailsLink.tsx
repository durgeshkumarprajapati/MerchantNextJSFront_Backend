'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AppText } from '@/lib/constants';

interface ViewDetailsLinkProps {
    href: string;
}

export function ViewDetailsLink({ href }: ViewDetailsLinkProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Link
            href={href}
            style={{
                fontWeight: '600',
                color: 'var(--primary)',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-sm)',
                background: isHovered ? 'rgba(102, 126, 234, 0.15)' : 'rgba(102, 126, 234, 0.05)',
                display: 'inline-block',
                transition: 'all 0.3s ease',
                transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
            }}
            onMouseOver={() => setIsHovered(true)}
            onMouseOut={() => setIsHovered(false)}
        >
            {AppText.Components.ViewDetailsLink.Text}
        </Link>
    );
}
