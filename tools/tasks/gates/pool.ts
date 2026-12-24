// The gates of a topic's pool, each a pure function of its tasks: the spread of difficulties, the
// share of pictures, of the topic and of the module, and the balance of keys, traps, kinds and
// questions read off the picture. A topic's pool is held to them once it has pool_minimum tasks.

import type { Sheet } from "@altnovatrail/picture-kit";
import type { SourceTask } from "../schema/task-source.ts";
import type { Idea } from "./idea.ts";
import { readsOff } from "./task.ts";
import type { Limits } from "./thresholds.ts";

/** The share, in percent, of tasks for which holds is true; none of no tasks. */
export function share(tasks: readonly SourceTask[], holds: (task: SourceTask) => boolean): number {
  return tasks.length === 0 ? 0 : (100 * tasks.filter(holds).length) / tasks.length;
}

/** The share of tasks whose statement shows a picture. */
export const pictured = (tasks: readonly SourceTask[]) => share(tasks, (t) => t.show_picture);

/** The share of tasks whose question the topic's idea reads off the picture, by readsOff. */
export const readOff = (tasks: readonly SourceTask[], idea: Idea | undefined, sheet?: Sheet) =>
  share(tasks, (t) => readsOff(t, idea, sheet));

const percent = (value: number) => `${Math.round(value)}%`;

/** G9: each difficulty from 1 to 5 has a task of the topic. */
export function difficulties(tasks: readonly SourceTask[], limits: Limits): string[] {
  if (tasks.length < limits.pool_minimum) return [];
  const missing = [1, 2, 3, 4, 5].filter((d) => !tasks.some((t) => t.difficulty === d));
  return missing.length === 0 ? [] : [`no task of difficulty ${missing.join(", ")}`];
}

/** G12 of a topic: its share of tasks with a picture is within picture_spread of its idea's. */
export function pictures(
  tasks: readonly SourceTask[],
  idea: Idea | undefined,
  limits: Limits,
): string[] {
  if (tasks.length < limits.pool_minimum || !idea) return [];
  const own = pictured(tasks);
  return Math.abs(own - idea.picture) > limits.picture_spread
    ? [
        `${percent(own)} of the tasks show a picture, more than ${limits.picture_spread} points from the idea's ${idea.picture}%`,
      ]
    : [];
}

/**
 * G12 of the module: its share of tasks with a picture is at least picture_share. It is held only
 * once every skill of the module's graph has tasks — the share of a few topics is not the module's
 * —, and until then why not is the note.
 */
export function modulePictures(
  tasks: readonly SourceTask[],
  skills: readonly string[] | undefined,
  least: number,
): { findings: string[]; note?: string } {
  const topics = new Set(tasks.map((t) => t.topic));
  const bare = (skills ?? []).filter((skill) => !topics.has(skill));
  if (skills === undefined || bare.length > 0)
    return {
      findings: [],
      note:
        skills === undefined
          ? "the module's share of pictures is held once it has a skill graph and every skill has tasks"
          : `the module's share of pictures is held once every skill of the graph has tasks: ${bare.join(", ")} ${bare.length === 1 ? "has" : "have"} none`,
    };
  const own = pictured(tasks);
  return own < least
    ? { findings: [`${percent(own)} of the module's tasks show a picture, less than ${least}%`] }
    : { findings: [] };
}

/** The kinds of picture-kit a task's pictures are: its scene's, its options', and choices for a picture of options. */
function kindsOf(task: SourceTask): string[] {
  const options = task.options.flatMap((o) => ("scene" in o ? [o.scene.kind] : []));
  return [
    ...(task.scene ? [task.scene.kind] : []),
    ...options,
    ...(options.length > 1 ? ["choices"] : []),
    ...(task.solution_scene ? [task.solution_scene.kind] : []),
  ];
}

/**
 * G13: no position of the options holds the key in more than key_position_share of the topic's
 * tasks; the wrong options show more than one trap; every kind of the topic's idea is drawn; and the
 * questions read off the picture are at most read_off_share of the tasks.
 */
export function balance(
  tasks: readonly SourceTask[],
  idea: Idea | undefined,
  limits: Limits,
  sheet?: Sheet,
): string[] {
  if (tasks.length < limits.pool_minimum) return [];
  const out: string[] = [];
  for (let at = 0; at < 5; at++) {
    const own = share(tasks, (t) => t.key === at);
    if (own > limits.key_position_share)
      out.push(
        `the key is option ${at + 1} in ${percent(own)} of the tasks, more than ${limits.key_position_share}%`,
      );
  }
  const traps = new Set(tasks.flatMap((t) => t.traps.flatMap((trap) => (trap ? [trap.trap] : []))));
  if (traps.size === 1) out.push(`every wrong option shows one trap, ${[...traps][0]}`);
  if (idea) {
    const drawn = new Set(tasks.flatMap(kindsOf));
    const unused = idea.kinds.filter((kind) => !drawn.has(kind));
    if (unused.length > 0) out.push(`no task draws the kind ${unused.join(", ")} of the topic`);
    const own = readOff(tasks, idea, sheet);
    if (own > limits.read_off_share)
      out.push(
        `${percent(own)} of the tasks read the answer off the picture, more than ${limits.read_off_share}%`,
      );
  }
  return out;
}
