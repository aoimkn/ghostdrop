import { type RefObject, useEffect } from "react";

type Point = { x: number; y: number };

// The middle of the mark's ring, in percent of the mark.
const CENTER: Point = { x: 46, y: 54 };

// Where the light turns back at the latest, in degrees either way from straight above. It stays
// clear of the bottom, as the glow behind the mark leans upwards.
const FARTHEST_TURN = 120;

// How much sooner than that it may turn back.
const EARLY_TURN = 20;

// One way from end to end at the typical pace.
const LEG_SECONDS = 14;

// How unevenly it goes: 0 keeps one pace, higher mixes longer drifts with quicker sweeps.
const UNEVENNESS = 0.5;

// How soon one pace gives way to another.
const PACE_CHANGE = 1;

// How far the light may sink towards the mark or swell away from it on its way, in percent of the
// mark.
const BULGE = { min: -10, max: 12 };

// A tab coming back from the background would otherwise take the whole absence as one step.
const MAX_STEP_SECONDS = 0.05;

function between(min: number, max: number): number {
  return min + (max - min) * Math.random();
}

function gaussian(): number {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
}

// Smooth noise around 0 with variance 1: a critically damped spring pushed at random. It has no
// intervals of its own, so nothing that follows it falls into a rhythm.
function smoothNoise(speed: number) {
  let value = gaussian();
  let velocity = 0;
  return (seconds: number) => {
    velocity +=
      (-speed * speed * value - 2 * speed * velocity) * seconds +
      2 * speed ** 1.5 * Math.sqrt(seconds) * gaussian();
    value += velocity * seconds;
    return value;
  };
}

// Circles the mark from its lower left over the top to its lower right and back, a little
// differently each way. Only the pace is left to chance: a light that could also turn back midway
// would look lost.
function wanderFrom(start: Point) {
  const radius = Math.hypot(start.x - CENTER.x, start.y - CENTER.y);
  const pace = smoothNoise(PACE_CHANGE);
  const turn = () => between(FARTHEST_TURN - EARLY_TURN, FARTHEST_TURN);
  let from = (Math.atan2(start.x - CENTER.x, CENTER.y - start.y) * 180) / Math.PI;
  let to = turn();
  let bulge = between(BULGE.min, BULGE.max);
  let progress = 0;

  return (seconds: number): Point => {
    progress += (Math.exp(UNEVENNESS * pace(seconds)) / LEG_SECONDS) * seconds;
    if (progress >= 1) {
      progress = 0;
      from = to;
      to = -Math.sign(from) * turn();
      bulge = between(BULGE.min, BULGE.max);
    }
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    const angle = ((from + (to - from) * eased) * Math.PI) / 180;
    const distance = radius + bulge * Math.sin(Math.PI * eased);
    return { x: CENTER.x + distance * Math.sin(angle), y: CENTER.y - distance * Math.cos(angle) };
  };
}

// Moves the light from where the styles put it, and returns it there when motion is unwelcome.
export function useWanderingLight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    let frame = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      element.style.removeProperty("--light-x");
      element.style.removeProperty("--light-y");
    };
    const start = () => {
      const styles = getComputedStyle(element);
      const wander = wanderFrom({
        x: Number.parseFloat(styles.getPropertyValue("--light-x")),
        y: Number.parseFloat(styles.getPropertyValue("--light-y")),
      });
      let last: number | undefined;
      const move = (now: number) => {
        const { x, y } = wander(Math.min((now - (last ?? now)) / 1000, MAX_STEP_SECONDS));
        last = now;
        element.style.setProperty("--light-x", `${x}%`);
        element.style.setProperty("--light-y", `${y}%`);
        frame = requestAnimationFrame(move);
      };
      frame = requestAnimationFrame(move);
    };

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const follow = () => {
      stop();
      if (!reducedMotion.matches) start();
    };
    follow();
    reducedMotion.addEventListener("change", follow);
    return () => {
      reducedMotion.removeEventListener("change", follow);
      stop();
    };
  }, [ref]);
}
