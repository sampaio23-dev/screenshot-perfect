export const sections = ["overview", "applications", "digital-twin", "briefing", "next-lap"] as const;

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

export const briefing = [
  {
    number: "01",
    title: "What is Virtual Reality?",
    summary: "An immersive, computer-generated world that responds to you in real time.",
    paragraphs: [
      "Virtual Reality lets a user experience and interact with a computer-generated environment as if physically present inside it. A headset with screens and sensors tracks movement: turn your head right, and the virtual world shows what is on the right.",
      "This creates immersion — the feeling of being surrounded by the digital environment. In F1 it can be combined with vehicle models, track data, steering wheels, pedals and motion systems.",
      "Simulation and VR are not the same thing. Many professional F1 simulators use large projection systems or multiple screens instead of headsets. Simulation recreates how a car and its environment behave; VR is the immersive way of experiencing a digital world.",
    ],
  },
  {
    number: "02",
    title: "How the technology works",
    summary: "Four systems working together: environment, vehicle, driver interface and data.",
    paragraphs: [
      "The virtual environment: a digital circuit with corners, elevation changes, kerbs and barriers — sometimes built with LiDAR, which uses laser measurements to create precise 3D models.",
      "The vehicle model: software recreates aerodynamics, suspension, tyres, braking, acceleration and vehicle dynamics.",
      "The driver interface: a realistic cockpit, steering wheel, pedals, screens or a headset. Advanced simulators add a motion platform to reproduce some physical sensations.",
      "Data and feedback: the simulator records the driver's performance and the virtual car's behaviour so engineers can analyse each lap. Mercedes-AMG Petronas describes its Driver-in-the-Loop simulator as using detailed car and circuit models, including LiDAR-scanned tracks.",
    ],
  },
  {
    number: "03",
    title: "Driver training and preparation",
    summary: "Learn every braking point and racing line before arriving at the circuit.",
    paragraphs: [
      "Drivers must know each circuit's layout, braking points, racing lines and elevation changes. Simulators let them practise these repeatedly — especially valuable at new or modified tracks.",
      "They can refine cornering, experiment with lines and adapt to changing grip or simulated weather. Real-world testing is limited by rules, cost, logistics and the calendar, so virtual mileage fills the gap.",
      "Simulation also builds consistency, reactions and decision-making under pressure. The goal: arrive at the race weekend with fewer unknowns.",
    ],
  },
  {
    number: "04",
    title: "Car development and engineering",
    summary: "Test configurations virtually, then let the driver feel the difference.",
    paragraphs: [
      "Every component, from front wing to suspension, affects performance, and one change can influence many others. Engineers test suspension settings, aero configurations, tyre behaviour and braking virtually.",
      "In a Driver-in-the-Loop simulator, drivers add subjective feedback — understeer, instability, an unpredictable rear — that helps engineers interpret the numbers.",
      "Physical testing and validation remain essential. The goal is to reduce unnecessary experimentation where tiny margins decide results.",
    ],
  },
  {
    number: "05",
    title: "Race strategy and decision-making",
    summary: "Explore pit stops, tyres, weather and safety cars before they happen.",
    paragraphs: [
      "Races involve tyre degradation, fuel, weather, traffic, pit stops, safety cars and rivals. Strategy teams simulate many scenarios so they are prepared for a range of outcomes, not a single plan.",
      "This work is mostly computational modelling and data analysis, not VR headsets — but it belongs to the same wider ecosystem of simulation, AI and engineering software.",
    ],
  },
  {
    number: "06",
    title: "Safety and risk reduction",
    summary: "A controlled space for situations too dangerous or costly to reproduce.",
    paragraphs: [
      "Engineers use computational simulations to study vehicle dynamics and structural behaviour under conditions that would be difficult or dangerous to reproduce physically.",
      "Drivers can practise handling grip changes and challenging scenarios where mistakes have no physical consequences.",
      "The role of VR itself shouldn't be exaggerated: most safety benefits come from engineering simulation and analysis, and none of it replaces the physical crash tests and inspections required by regulations.",
    ],
  },
  {
    number: "07",
    title: "Team collaboration and communication",
    summary: "Inspect a 3D car together instead of reading drawings on a screen.",
    paragraphs: [
      "Engineers, designers, mechanics and analysts can visualise car models in 3D, inspect parts from any angle, check maintenance access and discuss design changes more intuitively.",
      "VR can also support remote collaboration in a shared virtual environment. How much each team uses VR this way varies, but the potential for more visual communication is clear.",
    ],
  },
  {
    number: "08",
    title: "The fan experience",
    summary: "Virtual paddocks, garages and cockpit laps for fans anywhere.",
    paragraphs: [
      "Fans could explore a virtual paddock, enter a garage, examine a car or ride a lap from the cockpit — making F1 more accessible to people who can't travel to a Grand Prix.",
      "In October 2025, Aston Martin Aramco and BOSS announced an immersive experience powered by Apple Vision Pro. F1 22 also introduced a VR mode for PC players.",
      "These aren't the same as sitting in a real F1 car, but they offer a new perspective on the sport.",
    ],
  },
  {
    number: "09",
    title: "The advantages",
    summary: "Efficiency, cost, preparation, risk, sustainability and accessibility.",
    paragraphs: [
      "Efficiency: lots of testing without a real car at a circuit. Cost: simulators are expensive, but they can reduce some physical tests and manufacturing.",
      "Preparation: practise circuits and scenarios before the race. Risk reduction: a controlled space for dangerous scenarios.",
      "Sustainability: fewer physical tests and transport may lower some environmental impact, though simulators consume resources too. Accessibility and innovation: new ways for fans, students and engineers to explore F1.",
    ],
  },
  {
    number: "10",
    title: "The limitations",
    summary: "Realism, accuracy, cost, human factors and the need for physical validation.",
    paragraphs: [
      "Realism: no simulator fully reproduces the forces, vibration, heat and tyre feel of a real car. Motion platforms and force feedback deliver only part of it.",
      "Accuracy: a simulation is only as good as its models and data, so teams constantly work on correlation with the real car.",
      "Cost and complexity: specialised hardware, software, facilities and staff. Human factors: discomfort, eye strain, motion sickness and fatigue in headsets.",
      "Physical validation: virtual testing can't replace real testing and inspection. The best approach combines both.",
    ],
  },
  {
    number: "11",
    title: "The future",
    summary: "Digital twins, AI and more realistic, comfortable immersion.",
    paragraphs: [
      "A digital twin is a digital representation of a real system, updated with real-world data. Ever more detailed twins of cars, components and circuits could speed up exploration of changes.",
      "AI could analyse huge amounts of simulation data and suggest configurations — but engineers must still evaluate the results against knowledge and real-world validation.",
      "Better hardware, graphics and tracking could make VR more realistic, accessible and comfortable for engineers and fans alike. These are possibilities, not guarantees.",
    ],
  },
  {
    number: "12",
    title: "Conclusion",
    summary: "Formula 1 is a sport of speed — and of innovation.",
    paragraphs: [
      "VR and simulation help train drivers, develop cars, prepare for races, support decisions and create new fan experiences. They can't replace real driving or physical testing, but they open possibilities that would otherwise be difficult, expensive or impractical.",
      "As technology evolves, the physical and virtual worlds will grow closer — and the line between watching F1 from outside and experiencing it from the cockpit may keep blurring.",
    ],
  },
];
