import VideoProjectContent from '@/components/VideoProjectContent';
import type { ProjectId } from '../types';

export const id = 'uuid-35' as const satisfies ProjectId;

export const content = (
  <VideoProjectContent
    category="Aftermovie"
    title="Szalai - Magyar ugaron lemezbemutató"
    originalSrc="https://www.youtube.com/watch?v=pH4MYgxFzcQ"
    description="Szalai's album release concert, on the boat. Grateful I got to follow not only the making of the album, but also the day it hit the stage. All the friends were there — a full evening, worthy of the occasion."
    videoSrc="/assets/videos/szalai/szalai_a38_reel.mp4"
  />
);
