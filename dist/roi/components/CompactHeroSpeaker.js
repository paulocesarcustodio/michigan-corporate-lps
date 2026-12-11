import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import HeroSpeakerIdentity from './HeroSpeakerIdentity.js';
import WebinarSeal from './WebinarSeal.js';
import HeroImage from './HeroImage.js';
export default function CompactHeroSpeaker({ withAvatar = true }) {
    return _jsxs("div", { className: "hero-speaker-compact", children: [_jsxs("a", { className: "hero-compact-presenter", href: "https://webinar.michiganidiomas.com.br/?utm_source=calculadora&utm_medium=referral&utm_campaign=webinar-budget#andre", "aria-label": "Conhe\u00E7a Andr\u00E9 Genovese, CEO do Michigan Education Hub", children: [_jsx("span", { className: "hero-compact-avatar", children: withAvatar && _jsx(HeroImage, { src: "https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/roi/assets/images/speaker-avatar.jpg", width: "400", height: "400", alt: "", decoding: "async" }) }), _jsx(HeroSpeakerIdentity, {})] }), _jsx(WebinarSeal, {})] });
}
