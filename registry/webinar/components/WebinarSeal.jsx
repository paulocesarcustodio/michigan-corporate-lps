'use client';

import { useEffect, useRef } from 'react';
import * as motion from 'motion';
import { mountHeroSeal } from '../lib/hero-seal';

export default function WebinarSeal() {
  const sealRef = useRef(null);
  useEffect(() => {
    const seal = mountHeroSeal(sealRef.current, { motion });
    window.webinarSeal = seal;
    return () => {
      seal.destroy();
      if (window.webinarSeal === seal) delete window.webinarSeal;
    };
  }, []);
  return <div className="kv-seal">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 218" role="img" aria-labelledby="webinar-seal-title" ref={sealRef} className="webinar-premium-seal" data-premium-seal="" data-seal-animated="">
                <title id="webinar-seal-title">
                  {"WEBINAR AO VIVO GRATUITO"}
                </title>
                <desc>
                  {"Medalha dourada de preenchimento sólido, borda recortada e duas fitas. Tons de ouro e bronze nas dobras sugerem profundidade."}
                </desc>
                <g transform="rotate(5 100 105)">
                  <g data-seal-fill="" opacity="1">
                    <path d="M59 139 32 202 59 195 73 211 99 156Z" fill="#c4984e"></path>
                    <path d="M59 139 32 202 43 199 69 143Z" fill="#e0ba70"></path>
                    <path d="M86 151 65 202 73 211 99 156Z" fill="#9c7135"></path>
                    <path d="M141 139 168 202 141 195 127 211 101 156Z" fill="#af803b"></path>
                    <path d="M141 139 168 202 157 199 131 143Z" fill="#cfaa62"></path>
                    <path d="M114 151 135 202 127 211 101 156Z" fill="#825a28"></path>
                    <path d="M59 139 73 168 86 161 75 143Z M141 139 127 168 114 161 125 143Z" fill="#825a28"></path>
                    <path d="M100.00 4.00 L119.93 13.62 L142.00 15.25 L154.45 33.55 L172.75 46.00 L174.38 68.07 L184.00 88.00 L174.38 107.93 L172.75 130.00 L154.45 142.45 L142.00 160.75 L119.93 162.38 L100.00 172.00 L80.07 162.38 L58.00 160.75 L45.55 142.45 L27.25 130.00 L25.62 107.93 L16.00 88.00 L25.62 68.07 L27.25 46.00 L45.55 33.55 L58.00 15.25 L80.07 13.62Z" transform="translate(2 4)" fill="#98723a"></path>
                    <path d="M100.00 4.00 L119.93 13.62 L142.00 15.25 L154.45 33.55 L172.75 46.00 L174.38 68.07 L184.00 88.00 L174.38 107.93 L172.75 130.00 L154.45 142.45 L142.00 160.75 L119.93 162.38 L100.00 172.00 L80.07 162.38 L58.00 160.75 L45.55 142.45 L27.25 130.00 L25.62 107.93 L16.00 88.00 L25.62 68.07 L27.25 46.00 L45.55 33.55 L58.00 15.25 L80.07 13.62Z" fill="#e4c485"></path>
                    <circle cx="100" cy="89" r="73" fill="#b38b48"></circle>
                  </g>
                  <g fill="none" strokeLinejoin="round" strokeLinecap="round">
                    <path data-seal-outline="" pathLength="1" strokeDasharray="1" strokeDashoffset="0" d="M53 153 32 202 59 195 73 211 95 166" stroke="#e4c485" strokeWidth="1.8"></path>
                    <path data-seal-outline="" pathLength="1" strokeDasharray="1" strokeDashoffset="0" d="M147 153 168 202 141 195 127 211 105 166" stroke="#d4ad66" strokeWidth="1.8"></path>
                    <path data-seal-outline="" pathLength="1" strokeDasharray="1" strokeDashoffset="0" d="M100.00 4.00 L119.93 13.62 L142.00 15.25 L154.45 33.55 L172.75 46.00 L174.38 68.07 L184.00 88.00 L174.38 107.93 L172.75 130.00 L154.45 142.45 L142.00 160.75 L119.93 162.38 L100.00 172.00 L80.07 162.38 L58.00 160.75 L45.55 142.45 L27.25 130.00 L25.62 107.93 L16.00 88.00 L25.62 68.07 L27.25 46.00 L45.55 33.55 L58.00 15.25 L80.07 13.62Z" stroke="#f0d89c" strokeWidth="1.5"></path>
                  </g>
                  <g data-seal-message="" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fill="#382716" aria-hidden="true">
                    <circle data-seal-face="" cx="99" cy="87" r="69" fill="#d9b873" stroke="#efcf8d" strokeWidth="1.5"></circle>
                    <text data-seal-line="WEBINAR" x="100" y="64" fontSize="22" fontWeight="700" letterSpacing=".3">
                      {"WEBINAR"}
                    </text>
                    <text data-seal-line="AO VIVO" x="100" y="97" fontSize="29" fontWeight="800" letterSpacing="-.6">
                      {"AO VIVO"}
                    </text>
                    <text data-seal-line="GRATUITO" x="100" y="125" fontSize="22" fontWeight="700" letterSpacing=".3">
                      {"GRATUITO"}
                    </text>
                  </g>
                </g>
              </svg>
  </div>;
}
