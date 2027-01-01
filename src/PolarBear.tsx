import type { SVGProps } from 'react'

/** A softly shaded, aurora-lit polar bear cub used throughout the greeting. */
export function PolarBear(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 220 240" fill="none" role="img" aria-label="A glowing little polar bear" {...props}>
    <defs>
      <radialGradient id="bear-fur" cx="0" cy="0" r="1" gradientTransform="matrix(82 113 -112 81 76 54)" gradientUnits="userSpaceOnUse"><stop stopColor="#fffef8"/><stop offset=".48" stopColor="#edf5f4"/><stop offset=".82" stopColor="#c8dce0"/><stop offset="1" stopColor="#92b8c2"/></radialGradient>
      <linearGradient id="bear-body" x1="63" x2="163" y1="82" y2="224" gradientUnits="userSpaceOnUse"><stop stopColor="#fffef9"/><stop offset=".48" stopColor="#e8f2f1"/><stop offset="1" stopColor="#adcbd1"/></linearGradient>
      <linearGradient id="bear-ear" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fefcf6"/><stop offset="1" stopColor="#b7d2d8"/></linearGradient>
      <radialGradient id="aurora" cx="0" cy="0" r="1" gradientTransform="matrix(0 82 -82 0 110 145)" gradientUnits="userSpaceOnUse"><stop stopColor="#a5e8df" stopOpacity=".48"/><stop offset="1" stopColor="#8b8bf2" stopOpacity="0"/></radialGradient>
      <filter id="bear-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="bear-shadow" x="-40%" y="-30%" width="180%" height="180%"><feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#071421" floodOpacity=".3"/></filter>
    </defs>
    <ellipse cx="110" cy="226" rx="63" ry="11" fill="#d9f4ef" fillOpacity=".36" filter="url(#bear-blur)"/>
    <ellipse cx="110" cy="225" rx="48" ry="7" fill="#152838" fillOpacity=".18"/>
    <ellipse cx="110" cy="148" rx="74" ry="75" fill="url(#aurora)"/>
    <g filter="url(#bear-shadow)">
      <path d="M58 146c0-35 23-61 52-61s52 26 52 61v45c0 17-13 30-30 30H88c-17 0-30-13-30-30v-45Z" fill="url(#bear-body)"/>
      <ellipse cx="82" cy="192" rx="25" ry="19" fill="url(#bear-fur)"/>
      <ellipse cx="138" cy="192" rx="25" ry="19" fill="url(#bear-fur)"/>
      <ellipse cx="82" cy="198" rx="10" ry="6" fill="#91b5bf" fillOpacity=".55"/>
      <ellipse cx="138" cy="198" rx="10" ry="6" fill="#91b5bf" fillOpacity=".55"/>
      <path d="M57 122c-14 9-19 26-13 39 5 12 17 17 27 13l14-7-12-49-16 4Z" fill="url(#bear-fur)"/>
      <path d="M163 122c14 9 19 26 13 39-5 12-17 17-27 13l-14-7 12-49 16 4Z" fill="url(#bear-fur)"/>
      <ellipse cx="110" cy="140" rx="38" ry="50" fill="#f6f8f2" fillOpacity=".7"/>
      <circle cx="76" cy="53" r="21" fill="url(#bear-ear)"/>
      <circle cx="144" cy="53" r="21" fill="url(#bear-ear)"/>
      <circle cx="76" cy="55" r="10" fill="#c9dadd"/>
      <circle cx="144" cy="55" r="10" fill="#c9dadd"/>
      <path d="M58 88c0-30 23-51 52-51s52 21 52 51-22 52-52 52S58 118 58 88Z" fill="url(#bear-fur)"/>
      <path d="M72 72c7-12 20-20 34-20" stroke="white" strokeOpacity=".8" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="91" cy="88" rx="4.3" ry="5.5" fill="#263844"/>
      <ellipse cx="129" cy="88" rx="4.3" ry="5.5" fill="#263844"/>
      <circle cx="92.5" cy="86.5" r="1.4" fill="white"/>
      <circle cx="130.5" cy="86.5" r="1.4" fill="white"/>
      <ellipse cx="110" cy="103" rx="23" ry="17" fill="#fffdf7"/>
      <path d="M103 97c0-4 3-6 7-6s7 2 7 6c0 4-7 7-7 7s-7-3-7-7Z" fill="#263642"/>
      <path d="M110 104v5c0 5-5 7-9 5" stroke="#718b91" strokeWidth="2" strokeLinecap="round"/>
      <path d="M110 109c0 5 5 7 9 5" stroke="#718b91" strokeWidth="2" strokeLinecap="round"/>
      <ellipse cx="79" cy="104" rx="8" ry="4" fill="#e6a5a4" fillOpacity=".3"/>
      <ellipse cx="141" cy="104" rx="8" ry="4" fill="#e6a5a4" fillOpacity=".3"/>
      <path d="M74 125c11 8 22 11 36 11s25-3 36-11" stroke="#d3e5e2" strokeWidth="2" strokeLinecap="round"/>
      <path d="M74 153c10 8 22 12 36 12s26-4 36-12" stroke="#c4dce0" strokeWidth="2" strokeOpacity=".55"/>
    </g>
    <path d="M110 17v8m-4-4h8" stroke="#f4dfad" strokeWidth="2" strokeLinecap="round"/>
    <path d="m174 78 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#f5e6b8"/>
    <path d="m45 109 1.5 3.5L50 114l-3.5 1.5L45 119l-1.5-3.5L40 114l3.5-1.5L45 109Z" fill="#a6e9df"/>
  </svg>
}
