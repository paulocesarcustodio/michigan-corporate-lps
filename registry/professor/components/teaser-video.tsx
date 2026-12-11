'use client';

import { Play } from 'lucide-react';
import { VideoPlayer } from './sora-ui/effects/video-player';

const thumbnail = '/assets/manifesto-desktop-v2.jpg';
const mobileThumbnail = '/assets/manifesto-mobile-v2.jpg';

export function TeaserVideo({
  src,
  mobileSrc,
}: {
  src: string;
  mobileSrc: string;
}) {
  return (
    <div className="teaser teaser-sora">
      <div className="teaser-copy">
        <p className="eyebrow">ASSISTA À APRESENTAÇÃO</p>
        <h2>
          O mundo está ouvindo.
          <br />
          <em>Faça sua voz chegar.</em>
        </h2>
      </div>
      <VideoPlayer
        src={src}
        mobileSrc={mobileSrc}
        poster={thumbnail}
        mobilePoster={mobileThumbnail}
        dialogLabel="Apresentação Michigan e El Professor"
        triggerLabel="Assistir à apresentação Michigan e El Professor, 1 minuto e 5 segundos"
        triggerClassName="teaser-thumbnail"
        playerClassName="teaser-modal"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={mobileThumbnail} />
          <img
            className="teaser-thumbnail-image"
            src={thumbnail}
            alt="Cena do manifesto Michigan e El Professor"
            width={1280}
            height={720}
            loading="lazy"
          />
        </picture>
        <span className="teaser-thumbnail-shade" aria-hidden="true" />
        <span className="play-symbol" aria-hidden="true">
          <Play fill="currentColor" />
        </span>
        <span className="teaser-duration" aria-hidden="true">
          01:05
        </span>
      </VideoPlayer>
    </div>
  );
}
