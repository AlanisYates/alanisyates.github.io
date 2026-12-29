export interface ProjectPost {
  slug: string;
  label: string;
  date: string;
  title: string;
  lead: string;
  pipelineSteps?: string[];
  mediaCaption?: string;
  mediaImage?: string;
  paragraphs: Array<{ heading?: string; body: string }>;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

/**
 * Add Mission Console v0 here and set SITE.SHOW_PROJECTS = true in `src/config.ts` when ready to publish.
 */
export const PROJECT_POSTS: ProjectPost[] = [
  {
    slug: 'mission-console-v0',
    label: 'Mission Console · v0',
    date: 'Upcoming',
    title: 'Building a Real-Time Ground Station from Binary UDP to 3D Attitude',
    lead: 'Mission Console is an incremental ground-station and telemetry project bridging production web engineering with aerospace and robotics systems.',
    pipelineSteps: ['Binary UDP Emitter', 'Node WS Relay', 'React + Three.js Console'],
    mediaCaption: 'v0 Telemetry Pipeline',
    paragraphs: [
      {
        heading: 'Why binary packets first:',
        body: 'A Node.js emitter packs big-endian floats and sequence counters over raw UDP sockets so the protocol mirrors real vehicle telemetry rather than JSON REST calls. The relay decodes frames and streams them over WebSockets to a browser console rotating a 3D vehicle by incoming quaternions alongside live charts.',
      },
      {
        heading: 'Roadmap (v1 → v3):',
        body: 'Swapping the decoder for a zero-heap C++20 CCSDS parser with a lock-free SPSC ring buffer (v1), feeding in a 6-DOF simulator and Kalman filter rendering true, noisy, and estimated trajectories simultaneously (v2), and adding authenticated command uplink (v3).',
      },
    ],
    stack: ['TypeScript', 'UDP Binary', 'WebSockets', 'Three.js', 'React'],
    repoUrl: 'https://github.com/AlanisYates',
  },
];
