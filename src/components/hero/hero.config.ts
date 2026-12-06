export type Clip = readonly [number, number];

export const HERO_CONFIG = {
  // "placeholder" = built-in drawn character. Change to "frames" once your real pictures are in /public/hero-frames/
  mode: "frames" as "placeholder" | "frames",
  holdMs: 2600, // how long left/right reactions are held (2-3 seconds)
  text: {
    left: "Anyone here on the left?",
    right: "Anyone here on the right?",
    greet: ["Hey, it's you!", "Hiiii!", "Check out the portfolio"],
  },
  greetStepAt: [0, 0.3, 0.75], // when each greeting message appears (0 to 1 of the greeting)
  frames: {
    folder: "/hero-frames/", // files live in public/hero-frames/
    prefix: "frame_", // frame_0001.webp, frame_0002.webp ...
    digits: 4,
    ext: "webp",
    fps: 12,
    greetEndHoldMs: 500, // pause on the last greeting frame before returning to working
    // inclusive frame-number ranges inside your numbered sequence
    // working plays forward then backward (ping-pong). left/right/greet clips play once, in full.
    clips: {
      working: [1, 10] as Clip,
      left: [11, 57] as Clip,
      right: [58, 104] as Clip,
      greet: [105, 151] as Clip,
    },
  },
};
