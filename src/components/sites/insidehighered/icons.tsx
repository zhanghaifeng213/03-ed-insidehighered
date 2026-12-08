// SVG icons extracted from the source page markup
// (docs/research/insidehighered/raw/home.html + sect_* excerpts).

interface IconProps {
  className?: string;
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
      <rect width="28" height="2.4" y="2" fill="currentColor" />
      <rect width="28" height="2.4" y="10" fill="currentColor" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="14" viewBox="0 0 18 13" fill="none" aria-hidden="true">
      <path
        d="M10.8 1 16.2 6.4m0 0-5.4 5.4M16.2 6.4H1.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="14" viewBox="0 0 18 13" fill="none" aria-hidden="true">
      <path
        d="M7.2 1 1.8 6.4m0 0 5.4 5.4M1.8 6.4h14.4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 12 12 4M12 4H5.6M12 4v6.4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function EnvelopeIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
      <path
        d="M18 0H2C0.9 0 0.01 0.9 0.01 2L0 14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM18 4L10 9L2 4V2L10 7L18 2V4Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Subscribe panel feature icons (Lucide set used by the source page)

export function BookIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

export function UsersIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function FileTextIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

// Footer social icons (paths from the source footer markup)

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.8644 3H4.56988C3.94211 3.00408 3.43436 3.4483 3.42969 3.9975V20.0025C3.43436 20.5517 3.94211 20.9959 4.56988 21H14.4201V14.04H11.7454V11.3175H14.4201V9.315C14.4201 6.99 16.0404 5.7225 18.4237 5.7225C19.2209 5.7225 20.0182 5.7225 20.8155 5.8275V8.25H19.1781C17.8836 8.25 17.635 8.79 17.635 9.5775V11.31H20.7212L20.3183 14.0325H17.635V21H22.8644C23.4922 20.9959 23.9999 20.5517 24.0046 20.0025V3.9975C23.9999 3.4483 23.4922 3.00408 22.8644 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 19 19" fill="currentColor" aria-hidden="true">
      <path d="M9.49745 6.33198C7.75305 6.33198 6.32949 7.75557 6.32949 9.5C6.32949 11.2444 7.75305 12.668 9.49745 12.668C11.2418 12.668 12.6654 11.2444 12.6654 9.5C12.6654 7.75557 11.2418 6.33198 9.49745 6.33198ZM18.9989 9.5C18.9989 8.18811 19.0108 6.88811 18.9371 5.5786C18.8635 4.05757 18.5165 2.70766 17.4043 1.59541C16.2897 0.480781 14.9421 0.136173 13.4211 0.0624986C12.1093 -0.0111762 10.8093 0.000706907 9.49982 0.000706907C8.18796 0.000706907 6.88798 -0.0111762 5.5785 0.0624986C4.0575 0.136173 2.70761 0.483158 1.59538 1.59541C0.480772 2.71004 0.136171 4.05757 0.0624975 5.5786C-0.0111759 6.89049 0.000706894 8.19049 0.000706894 9.5C0.000706894 10.8095 -0.0111759 12.1119 0.0624975 13.4214C0.136171 14.9424 0.483149 16.2923 1.59538 17.4046C2.70999 18.5192 4.0575 18.8638 5.5785 18.9375C6.89036 19.0112 8.19034 18.9993 9.49982 18.9993C10.8117 18.9993 12.1117 19.0112 13.4211 18.9375C14.9421 18.8638 16.292 18.5168 17.4043 17.4046C18.5189 16.29 18.8635 14.9424 18.9371 13.4214C19.0132 12.1119 18.9989 10.8119 18.9989 9.5ZM9.49745 14.3744C6.80005 14.3744 4.62312 12.1974 4.62312 9.5C4.62312 6.80255 6.80005 4.62558 9.49745 4.62558C12.1948 4.62558 14.3718 6.80255 14.3718 9.5C14.3718 12.1974 12.1948 14.3744 9.49745 14.3744ZM14.5714 5.56434C13.9416 5.56434 13.433 5.05575 13.433 4.42595C13.433 3.79615 13.9416 3.28755 14.5714 3.28755C15.2012 3.28755 15.7098 3.79615 15.7098 4.42595C15.71 4.5755 15.6806 4.72361 15.6235 4.86181C15.5664 5.00001 15.4825 5.12558 15.3768 5.23133C15.271 5.33708 15.1455 5.42093 15.0073 5.47807C14.8691 5.53521 14.721 5.56453 14.5714 5.56434Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.47 3.00002H4.96423C4.13459 2.99566 3.45298 3.57199 3.42969 4.29752V19.65C3.44842 20.3773 4.13275 20.9559 4.96423 20.9475H22.47C23.3014 20.9559 23.9858 20.3773 24.0045 19.65V4.29752C23.9812 3.57199 23.2996 2.99566 22.47 3.00002ZM9.52637 18.3075H6.50873V9.74998H9.52637V18.3075ZM8.05002 8.55671C7.08645 8.55696 6.29872 7.88445 6.27545 7.04171C6.25849 6.62559 6.44 6.22203 6.77654 5.9276C7.11309 5.63317 7.57438 5.47437 8.05002 5.48921C8.98001 5.54586 9.70133 6.22239 9.70133 7.03796C9.70133 7.85353 8.98001 8.53006 8.05002 8.58671V8.55671ZM20.9869 18.2543H18.0036V14.0693C18.0036 13.0718 18.0036 11.7743 16.409 11.7743C14.8145 11.7743 14.5744 12.8693 14.5744 13.9718V18.2093H11.5225V9.74934H14.3687V10.8743H14.4287C15.0234 9.9708 16.1443 9.43274 17.3349 9.47934C20.4126 9.47934 20.9869 11.2793 20.9869 13.5668V18.2543Z"
        fill="currentColor"
      />
    </svg>
  );
}
