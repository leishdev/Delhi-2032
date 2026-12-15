// Simplified venue map: stadium, route, your position (blue) and your seat (saffron). Based on Figma "Venue map (illustrative)" (19:613) in Wayfinding 29:1075.
export function VenueMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 402 520" width={402} height={520} fill="none" className={className} role="img" aria-label="Illustrative map of Jawaharlal Nehru Stadium with your route from Gate 4 to Sector 13">
      <g>
<path d="M402 0H0V520H402V0Z" fill="#E6E6EB"/>
<path d="M0 470C120 440 260 480 402 440" strokeWidth="26" stroke="#D9D9DE"/>
<g>
<path d="M60 0V520Z" fill="black"/>
<path d="M60 0V520" strokeWidth="18" stroke="#D9D9DE"/>
</g>
<path d="M220 390C313.888 390 390 327.32 390 250C390 172.68 313.888 110 220 110C126.112 110 50 172.68 50 250C50 327.32 126.112 390 220 390Z" fill="white"/>
<path d="M220 362C297.32 362 360 311.856 360 250C360 188.144 297.32 138 220 138C142.68 138 80 188.144 80 250C80 311.856 142.68 362 220 362Z" fill="#F2F2F5"/>
<path d="M220 332C279.647 332 328 295.287 328 250C328 204.713 279.647 168 220 168C160.353 168 112 204.713 112 250C112 295.287 160.353 332 220 332Z" fill="#9F383F"/>
<path d="M220 306C265.287 306 302 280.928 302 250C302 219.072 265.287 194 220 194C174.713 194 138 219.072 138 250C138 280.928 174.713 306 220 306Z" fill="#3A7D44"/>
<path data-route="approach" d="M76 400C76.0533 399.833 76.1066 399.667 76.1599 399.5M101 331C100.926 331.157 100.851 331.314 100.777 331.472M79.0431 390.509C79.1503 390.176 79.2576 389.843 79.3649 389.51M82.2826 380.529C82.3917 380.197 82.5008 379.865 82.61 379.533M85.599 370.575C85.7115 370.244 85.8239 369.913 85.9365 369.582M89.0393 360.664C89.1569 360.334 89.2746 360.004 89.3924 359.675M92.6608 350.817C92.7856 350.49 92.9106 350.163 93.0357 349.837M96.5388 341.068C96.6735 340.745 96.8085 340.423 96.9437 340.102" strokeWidth="4" strokeLinecap="round" stroke="#1D1D1F"/>
<path data-route="main" pathLength={1} className="draw" style={{ ["--len" as string]: 1, animationDuration: "1100ms", animationDelay: "250ms" }} d="M101 331C126.279 349.175 158.164 360.148 191.812 362.25C225.461 364.353 259.034 357.47 287.433 342.649C315.831 327.827 337.503 305.876 349.157 280.13C360.81 254.384 361.808 226.249 352 200" strokeWidth="5" strokeLinecap="round" stroke="#1D1D1F"/>
<circle cx="352" cy="200" r="13" fill="#F9AF1C" stroke="white" strokeWidth="4" className="pop" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "1200ms" }}/>
<circle cx="76" cy="400" r="9" fill="#0A84FF" stroke="white" strokeWidth="4" className="pop" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "150ms" }}/>
</g>
    </svg>
  );
}
