// How Nature Works: the video wall (/how-nature-works/) and its deep-dive case studies.
//
// The clips are Learn Biomimicry's best performing LinkedIn videos, ranked by reactions
// (Buffer analytics, checked 14 December 2026). Figures are a snapshot; update them here.
//
// Videos: for now each clip plays from the copy Buffer stored when it was scheduled
// (buffer-media-uploads). Before this goes live, upload each MP4 to the Supabase storage
// bucket "example-videos" (or public/videos/ for files under 25 MB) and swap `video`
// for the new address. `poster` is the still shown before the clip loads (null: first frame);
// `size` is the clip's width and height, so tiles keep their shape while loading.
//
// Copy rules: no em dash, no all caps, no abbreviations, British spelling.

export const FILTERS = [
  ["move", "Move"],
  ["grip", "Stick and grip"],
  ["together", "Work together"],
  ["colour", "Change colour"],
  ["sense", "Sense and signal"],
  ["protect", "Protect"],
  ["grow", "Build and grow"],
  ["light", "Energy and light"],
];

const S3 = "https://buffer-media-uploads.s3.amazonaws.com";

// Order on the wall. `deep` names a case study in CASES below.
export const CLIPS = [
  {
    id: "photosynthesis", size: [460, 816], organism: "Water plant", filter: "light",
    hook: "Watch a leaf make oxygen, bubble by bubble.",
    caption: "Under water, the oxygen a plant gives off during photosynthesis becomes visible as a stream of tiny bubbles. Sunlight, water and carbon dioxide go in; sugar and oxygen come out. Almost every breath you take started like this.",
    video: `${S3}/63131d23e2468002bf16a6ee/6a0dc56aa1f04b16d3085766/1e7d8286ac478f73ec120cb2429b888c.original.webm`,
    poster: `${S3}/63131d2166446189b2cf3e1f/uploads/1779287398582/e52b2ff9-1138-48bc-a237-fda68b31e67b.jpeg`,
    stats: { reactions: 1321, comments: 63, shares: 150, impressions: 67463, date: "2026-09-24" },
  },
  {
    id: "gecko", size: [576, 1024], organism: "Tokay gecko", filter: "grip", deep: "how-gecko-feet-stick",
    hook: "Hangs by one toe. No glue, no suction.",
    caption: "Each foot carries hundreds of thousands of hairs, and every hair splits into hundreds of finer tips. Close enough to a surface, the weakest attraction in chemistry adds up to a grip that holds the whole animal.",
    video: `${S3}/63131d21664461c895cf3e20/6aed760061f1ef6bf978141d`,
    poster: `${S3}/63131d21664461c895cf3e20/6aed760061f1ef6bf978141d/thumbnail`,
    stats: { reactions: 1079, comments: 33, shares: 83, impressions: 51460, date: "2026-11-12" },
  },
  {
    id: "manta", size: [576, 1024], organism: "Manta ray and Festo Air Ray", filter: "move", deep: "how-manta-rays-fly-through-water",
    hook: "A machine that flies through air the way a manta swims.",
    caption: "Festo's Air Ray is a helium-filled ray driven by the same flapping wave a manta ray uses in water. Its wings use the Fin Ray structure, which bends towards a push instead of away from it.",
    video: `${S3}/63131d23e2468002bf16a6ee/69846a4e4b356b2cff0570a8/1423e036954fbab70551a8e759f39a99.original.mp4`,
    poster: "https://images.buffer.com/thumbnail/Iq7OUwEn_VVbRA-FvmDerIYp4fJ2p5wbZj96bAPXebg?url=https%3A%2F%2Fbuffer-media-uploads.s3.amazonaws.com%2F63131d23e2468002bf16a6ee%2F69846a4e4b356b2cff0570a8%2F1423e036954fbab70551a8e759f39a99.original.mp4",
    stats: { reactions: 1065, comments: 31, shares: 56, impressions: 329055, date: "2026-12-08" },
  },
  {
    id: "murmuration", size: [460, 574], organism: "Common starling", filter: "together", deep: "how-murmurations-work",
    hook: "Thousands of birds, no leader, one shape.",
    caption: "A murmuration confuses falcons, which struggle to pick out one bird from a shape-shifting cloud. Nobody is in charge: each starling simply keeps pace with the few birds closest to it.",
    video: `${S3}/63131d23e2468002bf16a6ee/6a30007f212d9b3db90f7b61/4d4e7e3cd0e9c52a6ed73eb38f7af98e.original_transcoded.mp4`,
    poster: "https://images.buffer.com/thumbnail/5hbPVBTjsw2-EBFyeYjuotdTaVTUBhaJwsF9TICnp-g?url=https%3A%2F%2Fbuffer-media-uploads.s3.amazonaws.com%2F63131d23e2468002bf16a6ee%2F6a30007f212d9b3db90f7b61%2F4d4e7e3cd0e9c52a6ed73eb38f7af98e.original_transcoded.mp4",
    stats: { reactions: 922, comments: 64, shares: 61, impressions: 152495, date: "2026-12-03" },
  },
  {
    id: "octopus", size: [720, 1008], organism: "Common octopus", filter: "colour",
    hook: "Colourblind, and still a master of camouflage.",
    caption: "Two systems run at once. Pigment sacs called chromatophores open and shut in milliseconds to change colour, while muscular bumps called papillae push the skin into spikes and ridges. Engineers at Cornell have built a stretchable skin that pops into three-dimensional shapes the same way.",
    video: `${S3}/63131d21664461c895cf3e20/6aed76c95d8e1a0f1753014e`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 886, comments: 63, shares: 50, impressions: 79151, date: "2026-11-16" },
  },
  {
    id: "hummingbird", size: [720, 1280], organism: "Hummingbird", filter: "move",
    hook: "A barrel roll at fifty wingbeats a second.",
    caption: "A wasp lands on a hummingbird and it simply rolls it off. The wings trace a figure of eight, making lift on the upstroke as well as the downstroke. Filmed in slow motion by Nicolas Reusens.",
    video: `${S3}/63131d21664461c895cf3e20/6aed77ce61f1ef6bf9781a4c`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 528, comments: 24, shares: 22, impressions: 88740, date: "2026-11-19" },
  },
  {
    id: "spider-web", size: [720, 1280], organism: "Orb-weaver spider", filter: "sense",
    hook: "A web that birds can see and we cannot.",
    caption: "Some orb-weavers spin strands that reflect ultraviolet light. Birds see ultraviolet, swerve, and the web survives. Arnold Glas turned the idea into Ornilux, a glass with an ultraviolet pattern that birds avoid and people barely notice.",
    video: `${S3}/63131d21664461c895cf3e20/6ae46b2b184a07d2d9b39714`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 485, comments: 21, shares: 33, impressions: 26468, date: "2026-11-02" },
  },
  {
    id: "woodpecker", size: [720, 882], organism: "Woodpecker", filter: "protect",
    hook: "Twenty strikes a second, and no headache.",
    caption: "For years we were told a woodpecker's skull works like a shock absorber. In 2022 a team at the University of Antwerp found the opposite: the head behaves like a stiff hammer, and a small brain is what keeps each blow below the level that would cause harm.",
    video: `${S3}/63131d21664461c895cf3e20/6aed7834d0202b71aa11b320`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 448, comments: 46, shares: 17, impressions: 370777, date: "2026-11-23" },
  },
  {
    id: "cuttlefish", size: [1280, 720], organism: "Australian giant cuttlefish", filter: "colour",
    hook: "From brown to deep red in a third of a second.",
    caption: "Under the skin sit tiny sacs of pigment, each wrapped in its own ring of muscle. Pull the muscles and the sac stretches flat so the colour shows; relax them and it shrinks back to a dot.",
    video: `${S3}/63131d21664461c895cf3e20/6b0ece368c55699d621fca26`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 408, comments: 8, shares: 22, impressions: 68409, date: "2026-12-09" },
  },
  {
    id: "mycelium", size: [1080, 1440], organism: "Fungi and mycelium", filter: "grow",
    hook: "The mushroom is not the organism.",
    caption: "The mushroom is only the fruit. The organism is the mycelium, a network of threads that runs through wood and soil. Fed farm waste, it binds it from the inside, growing packaging and panels without a factory.",
    video: `${S3}/63131d21664461c895cf3e20/6abd11812e0b8a11c16531d8_transcoded.mp4`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 396, comments: 19, shares: 50, impressions: 30925, date: "2026-10-28" },
  },
  {
    id: "squirting-cucumber", size: [442, 662], organism: "Squirting cucumber", filter: "move",
    hook: "Seeds fired at twenty metres a second.",
    caption: "The fruit builds up pressure for days, then lets go in milliseconds and sprays its seeds in a jet of slime. A team from Oxford and Manchester modelled it in 2024; it is the same physics behind needle-free injectors.",
    video: `${S3}/63131d21664461c895cf3e20/6aed792d61f1ef6bf97820b1`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 373, comments: 14, shares: 25, impressions: 76714, date: "2026-11-30" },
  },
  {
    id: "beluga", size: [720, 1280], organism: "Beluga whale", filter: "sense",
    hook: "Steers sound by changing the shape of its head.",
    caption: "A beluga's melon, the soft dome on its forehead, can change shape to aim its echolocation beam. This natural beam steering is inspiring sonar and medical imaging that is more precise and uses less energy.",
    video: `${S3}/63131d23e2468002bf16a6ee/698469734372829b280cf4d7/0dd808843b28b989f198773e03f9bb3b.original_transcoded.mp4`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 363, comments: 19, shares: 13, impressions: 287098, date: "2026-10-27" },
  },
  {
    id: "bioluminescence", size: [608, 1080], organism: "Dinoflagellates and a whale shark", filter: "light",
    hook: "Light with almost no heat.",
    caption: "A whale shark glides through glowing algae. Each single cell flashes when the water around it is disturbed, and almost all the energy of that chemical reaction leaves as light rather than heat.",
    video: `${S3}/63131d21664461c895cf3e20/6abd0581ec4277e3b4e17e65`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 328, comments: 4, shares: 32, impressions: 17079, date: "2026-10-02" },
  },
  {
    id: "weevil", size: [1280, 720], organism: "Weevil", filter: "move",
    hook: "Unfolds its wings faster than you can blink.",
    caption: "Filmed at 6,000 frames a second: the hard wing cases lock up, the flight wings unfold from a tight fold pattern, and it is airborne. Satellite engineers face the same problem of packing a large surface small and opening it once, perfectly.",
    video: `${S3}/63131d21664461c895cf3e20/6aed7b535d8e1a0f175315b2`,
    poster: null, // no still from Buffer: the tile shows the clip's first frame
    stats: { reactions: 317, comments: 16, shares: 27, impressions: 73141, date: "2026-12-10" },
  },
];

// Deep dives. `lab` picks the interactive component in src/components/hnw/.
// `examples` are slugs from the examples database, shown as cards at the end.
export const CASES = {
  "how-murmurations-work": {
    clip: "murmuration",
    lab: "murmuration",
    pattern: "Collective motion",
    question: "How do thousands of birds turn as one, when none of them can see the whole flock?",
    facts: [["7", "Neighbours each starling keeps track of"], ["3", "Simple urges, and no leader"], ["10,000+", "Starlings in a large murmuration"]],
    usedIn: "Swarm robotics, drone light shows, crowd and traffic modelling",
    title: "How murmurations work",
    seoTitle: "How murmurations work: the rules behind a starling flock",
    description: "Why thousands of starlings move as one with no leader: the three simple rules behind a murmuration, the seven-neighbour trick, and an interactive flock to play with.",
    organism: "Common starling (Sturnus vulgaris)",
    tagline: "Thousands of birds, no leader, one shape.",
    intro: [
      "On winter evenings, tens of thousands of starlings gather over their roost and pour across the sky as one shape. No bird is in charge and none can see the whole flock. Each one follows a few local rules: keep a little space, match the direction of the birds around you, and drift towards them.",
      "The surprise came from researchers in Rome, who filmed flocks in three dimensions and found that each starling keeps track of about six or seven nearest neighbours, however near or far they are. Counting neighbours instead of measuring distance is what lets the flock stretch, squeeze and stay together. A turn started by a few birds on the edge can sweep across the whole flock in under a second.",
    ],
    terms: { "nearest neighbours": "The handful of birds closest to a starling at any moment, counted by rank, not by distance." },
    goodFor: "Coordinating many moving parts with no one in control. The same rules steer swarms of robots and drones, model crowds and traffic, and help any system stay together and react fast without a boss.",
    why: [
      ["Safety in numbers", "A falcon needs to single out one bird. A dense, shape-shifting cloud makes that very hard."],
      ["Sharing the roost", "Murmurations gather over communal roosts at dusk, where birds may share warmth and information before settling for the night."],
      ["No single point of failure", "Because every bird runs the same rules, losing any one of them changes nothing."],
    ],
    didYouKnow: "Information travels through a murmuration faster than any bird flies. A change of direction can pass from bird to bird at roughly three times the speed of the birds themselves, which is why the whole flock seems to turn at once.",
    findInNature: [
      ["Sardine bait balls", "Fish school with the same three urges, tightening into a ball when a predator comes close."],
      ["Locust bands", "Young locusts march in step, each matching the insects nearest to it."],
      ["Midge swarms", "Without the urge to align, a swarm hovers in place as a loose cloud."],
    ],
    examples: ["swarm-intelligence-blockchain", "encycle-termite-swarm", "honeybee-foraging-algorithm"],
    sources: [
      ["Ballerini and colleagues (2008). Interaction ruling animal collective behaviour depends on topological rather than metric distance. Proceedings of the National Academy of Sciences.", "https://doi.org/10.1073/pnas.0711437105"],
      ["Cavagna and colleagues (2010). Scale-free correlations in starling flocks. Proceedings of the National Academy of Sciences.", "https://doi.org/10.1073/pnas.1005766107"],
      ["Reynolds (1987). Flocks, herds and schools: a distributed behavioral model. Computer Graphics.", "https://doi.org/10.1145/37402.37406"],
    ],
  },

  "how-gecko-feet-stick": {
    clip: "gecko",
    lab: "gecko",
    pattern: "Dry adhesion",
    question: "How does an animal hang from glass by a single toe, with no glue and no suction?",
    facts: [["200", "Micronewtons held by one hair, about the weight of an ant"], ["100+", "Kilograms all its hairs could hold in theory"], ["200", "Nanometres across each tip"]],
    usedIn: "Reusable dry adhesives, space grippers, medical tapes",
    title: "How gecko feet stick",
    seoTitle: "How gecko feet stick: van der Waals forces and split contacts",
    description: "How a gecko hangs by one toe with no glue or suction: millions of split hairs, van der Waals forces and a clever peel. Play with the maths in an interactive explainer.",
    organism: "Tokay gecko (Gekko gecko)",
    tagline: "Weak forces, repeated at scale, become strong.",
    intro: [
      "A gecko can sprint up glass and hang from a ceiling by a single toe, with no glue and no suction. Its toes are lined with ridges carrying hundreds of thousands of hairs called setae, each about a tenth as wide as a human hair. Every seta then splits into hundreds of flat tips, called spatulae, only about 200 nanometres across.",
      "Those tips get so close to a surface that van der Waals forces, the faint attraction between any two molecules, take hold. One of these forces is almost nothing. Billions of them together hold the whole animal. To let go, the gecko does not pull straight off: it peels its toes up from the tip, like tape, and the grip releases in milliseconds.",
    ],
    terms: { "van der Waals forces": "A weak attraction between any two molecules that are very close together. It works on almost any surface, wet or dry, even in a vacuum." },
    goodFor: "Gripping without glue, suction or residue. Gecko-inspired grippers handle delicate parts and work in a vacuum, where suction cups fail, which is why NASA's Jet Propulsion Laboratory built them to catch objects in space.",
    why: [
      ["Split the contact", "Many small tips grip far harder than one big pad of the same size, and they fit into the roughness of real surfaces."],
      ["Stay clean", "The tips shed dirt as the gecko walks, so the feet clean themselves with every step."],
      ["Let go easily", "Grip depends on the angle of pull. Pull along the surface and it holds; peel upwards and it lets go."],
    ],
    didYouKnow: "A single seta can hold about 200 micronewtons, roughly the weight of an ant. Researchers who measured it estimated that if every seta on a gecko gripped at once, the animal could hold more than 100 kilograms. It only ever uses a small fraction.",
    findInNature: [
      ["Anolis lizards", "A separate lizard family that evolved hairy toe pads on its own, a sign the trick really works."],
      ["Jumping spiders", "Tufts of tiny split hairs on their feet let them walk up glass."],
      ["Beetle feet", "Some leaf beetles split their contact into hairs too, helped by a little fluid."],
    ],
    examples: ["gecko-dry-adhesive", "gecko-adhesive-bandage", "interface-gecko-carpet-adhesive"],
    sources: [
      ["Autumn and colleagues (2000). Adhesive force of a single gecko foot-hair. Nature.", "https://doi.org/10.1038/35015073"],
      ["Arzt, Gorb and Spolenak (2003). From micro to nano contacts in biological attachment devices. Proceedings of the National Academy of Sciences.", "https://doi.org/10.1073/pnas.1534701100"],
      ["Autumn and colleagues (2002). Evidence for van der Waals adhesion in gecko setae. Proceedings of the National Academy of Sciences.", "https://doi.org/10.1073/pnas.192252799"],
    ],
  },

  "how-manta-rays-fly-through-water": {
    clip: "manta",
    lab: "manta",
    pattern: "Travelling-wave flight",
    question: "How does a ray weighing more than a tonne glide through water with so little effort?",
    facts: [["0.2 to 0.4", "The efficient Strouhal band"], ["1,000+", "Kilograms a large manta can weigh"], ["2007", "The year Festo flew the Air Ray"]],
    usedIn: "Underwater robots, flapping drones, Fin Ray grippers",
    title: "How manta rays fly through water",
    seoTitle: "How manta rays swim: the travelling wave and the Fin Ray effect",
    description: "How a manta ray swims with a travelling wave, why the best swimmers keep a Strouhal number between 0.2 and 0.4, and how Festo turned it into the flying Air Ray.",
    organism: "Oceanic manta ray (Mobula birostris)",
    tagline: "A wave, not a hinge.",
    intro: [
      "A manta ray does not paddle. Its wide pectoral fins flap up and down while a wave runs along them from front to back, so each part of the fin pushes water backwards a moment after the part in front of it. Lift and thrust come together, and an animal weighing more than a tonne glides with little effort.",
      "Across nature, from birds and bats to sharks and rays, animals cruising efficiently settle on a similar rhythm: a Strouhal number between about 0.2 and 0.4. Festo's Air Ray borrowed the manta's motion to fly a helium-filled ray through the air, driving its wings with the Fin Ray structure, a fish fin-inspired frame that bends towards a push instead of away from it.",
    ],
    terms: { "Strouhal number": "How far the fin tip travels on each beat compared with how far the animal moves forward. Efficient swimmers and fliers stay between about 0.2 and 0.4." },
    goodFor: "Moving through water or air smoothly and quietly. The same ideas drive soft underwater robots, flapping drones and Fin Ray grippers that wrap gently round fragile things like fruit and eggs.",
    why: [
      ["A wave, not a hinge", "Every part of the fin does some of the work, so no single joint has to push hard."],
      ["Lift and thrust together", "The flapping holds the ray up as it drives it forwards, so it can glide between beats."],
      ["Gentle on the water", "Smooth waves shed fewer swirls, which wastes less energy and makes less noise."],
    ],
    didYouKnow: "Push on the side of a fish's tail fin and it bends towards your finger, not away from it. Leif Kniese noticed this while fishing; it became the Fin Ray effect, now used in grippers on factory robots.",
    findInNature: [
      ["Stingrays and skates", "Bottom dwellers that ripple more waves along a shorter, rounder fin."],
      ["Cuttlefish", "A fringe of fin around the body ripples in waves for slow, precise hovering."],
      ["Penguins and turtles", "Flappers rather than wavers, but cruising in the same efficient Strouhal band."],
    ],
    examples: ["manta-ray-underwater-robot"],
    sources: [
      ["Taylor, Nudds and Thomas (2003). Flying and swimming animals cruise at a Strouhal number tuned for high power efficiency. Nature.", "https://doi.org/10.1038/nature02000"],
      ["Festo Bionic Learning Network (2007). Air_ray: floating manta ray with beating wing drive.", "https://www.festo.com/us/en/e/about-festo/research-and-development/bionic-learning-network/highlights-from-2006-to-2009/air-ray-id_33851/"],
      ["Fish and colleagues (2016). Hydrodynamic performance of aquatic flapping: efficiency of underwater flight in the manta. Aerospace.", "https://doi.org/10.3390/aerospace3030020"],
    ],
  },
};

export const clipById = (id) => CLIPS.find((c) => c.id === id);
export const fmt = (n) => Number(n).toLocaleString("en-GB");
