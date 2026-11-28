export const sections = ["overview", "applications", "digital-twin", "next-lap"] as const;

export const metrics = [
  {
    value: 200,
    suffix: "+",
    decimals: 0,
    label: "CAR SENSORS",
    detail: "Every input. Every response.",
  },
  {
    value: 0.001,
    suffix: "s",
    decimals: 3,
    label: "SIM PRECISION",
    detail: "A world measured in milliseconds.",
  },
  {
    value: 100,
    suffix: "%",
    decimals: 0,
    label: "VIRTUAL TRACK PREP",
    detail: "Know the circuit before the first lap.",
  },
  {
    value: 5,
    suffix: "G",
    decimals: 0,
    label: "UNSIMULATED FORCE",
    detail: "The limit of the virtual world.",
  },
];

export const pillars = [
  {
    number: "01",
    category: "PERFORMANCE",
    title: "Driver-in-the-Loop",
    subtitle: "The race begins before the track.",
    icon: "simulator",
    text: "A real cockpit. A virtual circuit. A continuous loop between human instinct and vehicle physics.",
    heading: "Prepare for every scenario.",
    details: [
      "FIA on-track testing restrictions make simulator sessions a critical part of circuit preparation and setup development.",
      "Engineers can vary weather, grip and tire degradation, then replay the same conditions to compare decisions.",
      "Steering, pedals and motion cues connect the cockpit to a real-time vehicle model. The feedback improves both preparation and the model itself.",
    ],
    takeaway: "Repeatable conditions. Faster learning. No track time.",
  },
  {
    number: "02",
    category: "AERODYNAMICS",
    title: "Aero, before carbon",
    subtitle: "See what the airflow sees.",
    icon: "aero",
    text: "Inspect a full-scale virtual car. Explore complex airflow before a single part reaches production.",
    heading: "Prototype without manufacturing.",
    details: [
      "CAVE and VR environments let engineers inspect CAD geometry at 1:1 scale and review packaging together.",
      "CFD results can be explored around wings, floor edges and cooling ducts. VR visualizes the results; the solver calculates the flow.",
      "Virtual design reviews help prioritize prototypes under the F1 budget cap. Physical wind tunnels and track validation remain essential.",
    ],
    takeaway: "Virtual inspection complements CFD and the wind tunnel.",
  },
  {
    number: "03",
    category: "OPERATIONS",
    title: "One connected crew",
    subtitle: "Precision is a team sport.",
    icon: "crew",
    text: "From wheel-gun choreography to factory collaboration, bring the whole operation into the same space.",
    heading: "Rehearse. Collaborate. Respond.",
    details: [
      "VR training can help crews rehearse roles, spatial awareness and wheel-gun choreography without a live car.",
      "Physical practice remains necessary for tool weight, muscle memory and the forces of an actual pit stop.",
      "Shared virtual environments can connect trackside and factory engineers around telemetry and a common vehicle model.",
    ],
    takeaway: "A shared picture, from the pit lane to the factory.",
  },
  {
    number: "04",
    category: "EXPERIENCE",
    title: "Beyond the broadcast",
    subtitle: "A new perspective on racing.",
    icon: "broadcast",
    text: "Halo-level perspectives. Live AR overlays. A closer connection between the circuit and the audience.",
    heading: "Make the invisible visible.",
    details: [
      "360° and halo-level views can place fans close to the cockpit perspective revealing the circuit from inside the car.",
      "Unreal Engine and real-time graphics can power augmented reality track overlays that explain racing lines and circuit context.",
      "Broadcast AR overlays graphics onto a live feed; immersive VR presents a surrounding virtual experience. They share tools, not the same format.",
    ],
    takeaway: "More context for the audience. A new way to see F1.",
  },
];

export function adjacentSection(current: number, direction: number) {
  return Math.max(0, Math.min(sections.length - 1, current + direction));
}
