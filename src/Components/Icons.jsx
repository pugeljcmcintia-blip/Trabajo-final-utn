import React from 'react'

const base = {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
}

/* Iconos de trazo (interfaz) */
function Icon({ children, className, strokeWidth = 1.8 }) {
    return (
        <svg
            {...base}
            className={className}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {children}
        </svg>
    )
}

/* Logo oficial de WhatsApp (trazo de simple-icons, licencia CC0) */
export function WhatsAppLogo({ className }) {
    return (
        <svg {...base} className={className} fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
    )
}

export function SearchIcon({ className }) {
    return (
        <Icon className={className}>
            <circle cx="11" cy="11" r="7" />
            <line x1="16.2" y1="16.2" x2="21" y2="21" />
        </Icon>
    )
}

export function ChatPlusIcon({ className }) {
    return (
        <Icon className={className}>
            <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.7 8.7 0 0 1-3.4-.7L3 21l1.8-4.9A8.4 8.4 0 1 1 21 11.5Z" />
            <line x1="12" y1="8" x2="12" y2="15" />
            <line x1="8.5" y1="11.5" x2="15.5" y2="11.5" />
        </Icon>
    )
}

export function MenuIcon({ className }) {
    return (
        <Icon className={className}>
            <circle cx="12" cy="5" r="1.7" fill="currentColor" stroke="none" />
            <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
            <circle cx="12" cy="19" r="1.7" fill="currentColor" stroke="none" />
        </Icon>
    )
}

export function BackIcon({ className }) {
    return (
        <Icon className={className} strokeWidth={2.2}>
            <polyline points="15 18 9 12 15 6" />
        </Icon>
    )
}

export function SmileIcon({ className }) {
    return (
        <Icon className={className}>
            <circle cx="12" cy="12" r="9" />
            <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" />
            <circle cx="9" cy="9.5" r=".9" fill="currentColor" stroke="none" />
            <circle cx="15" cy="9.5" r=".9" fill="currentColor" stroke="none" />
        </Icon>
    )
}

export function PlusIcon({ className }) {
    return (
        <Icon className={className}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
        </Icon>
    )
}

export function SendIcon({ className }) {
    return (
        <svg {...base} className={className} fill="currentColor">
            <path d="M3.4 20.4 21 12 3.4 3.6l0 6.4 12 2-12 2v6.4Z" />
        </svg>
    )
}

export function LockIcon({ className }) {
    return (
        <Icon className={className}>
            <rect x="5" y="10" width="14" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </Icon>
    )
}

export function CheckIcon({ className }) {
    return (
        <Icon className={className} strokeWidth={2}>
            <polyline points="4 12.5 9 17.5 20 6.5" />
        </Icon>
    )
}

export function DoubleCheckIcon({ className }) {
    return (
        <Icon className={className} strokeWidth={2}>
            <polyline points="1 12.5 5.5 17 14 7" />
            <polyline points="8.5 12.5 13 17 22 7" />
        </Icon>
    )
}

export function PhoneIcon({ className }) {
    return (
        <Icon className={className}>
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
        </Icon>
    )
}

export function VideoIcon({ className }) {
    return (
        <Icon className={className}>
            <path d="m22 8-6 4 6 4V8Z" />
            <rect x="2" y="6" width="14" height="12" rx="2" />
        </Icon>
    )
}
