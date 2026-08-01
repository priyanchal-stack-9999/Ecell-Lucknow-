export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#initiatives", label: "Initiatives" },
  { href: "#events", label: "Events" },
  { href: "#hub", label: "Startup Hub" },
  { href: "#gallery", label: "Gallery" },
  { href: "#team", label: "Team" },
  { href: "#partners", label: "Partners" },
  { href: "#contact", label: "Contact" },
] as const;

export const ABOUT_CARDS = [
  {
    title: "Innovation",
    body: "Zero-to-one thinking baked into every workshop, ideathon, and sprint.",
  },
  {
    title: "Leadership",
    body: "Student-led with faculty mentors — operators who ship, not spectators.",
  },
  {
    title: "Incubation",
    body: "Hands-on support from sketch to working venture inside campus walls.",
  },
  {
    title: "Funding",
    body: "Pitch readiness, grant pathways, and investor-facing storytelling.",
  },
  {
    title: "Networking",
    body: "Rooms full of co-founders, alumni operators, and regional builders.",
  },
  {
    title: "Hackathons",
    body: "High-velocity builds that stress-test ideas in compressed time.",
  },
  {
    title: "Mentorship",
    body: "1:1 guidance from founders who've failed, shipped, and scaled.",
  },
  {
    title: "Pitching",
    body: "Panels that sharpen your story until it earns conviction.",
  },
] as const;

export const TIMELINE = [
  "Idea",
  "Prototype",
  "MVP",
  "Funding",
  "Scaling",
  "Global Startup",
] as const;

export const WHY_JOIN = [
  { title: "Startup Exposure", body: "Live briefings with founders building in the wild." },
  { title: "Investor Connect", body: "Structured intros when your traction is ready." },
  { title: "Founder Network", body: "Peers who build with you — not around you." },
  { title: "Hackathons", body: "Flagship sprints that force clarity and speed." },
  { title: "Competitions", body: "Pitch nights with real judges and real stakes." },
  { title: "Mentorship", body: "Operators who review your product, not your slides." },
  { title: "Internships", body: "Pipelines into early-stage teams hiring hungry talent." },
  { title: "Industry Experts", body: "Sessions with people shipping at scale today." },
] as const;

export const STATS = [
  { value: 1000, suffix: "+", label: "Students" },
  { value: 50, suffix: "+", label: "Events" },
  { value: 100, suffix: "+", label: "Workshops" },
  { value: 20, suffix: "+", label: "Startups" },
  { value: 10, suffix: "Cr+", prefix: "₹", label: "Ecosystem Value" },
] as const;

export const EVENTS = [
  {
    tag: "Featured",
    title: "Founders' Meetup",
    date: "Coming soon",
    blurb: "An evening with early-stage founders from across the region.",
  },
  {
    tag: "Upcoming",
    title: "48-Hour Ideathon",
    date: "Coming soon",
    blurb: "Build, break, and pitch — compressed into one weekend.",
  },
  {
    tag: "Upcoming",
    title: "Pitch Night",
    date: "Coming soon",
    blurb: "Five teams. Five minutes. One panel that doesn't blink.",
  },
] as const;

export const TEAM = [
  { name: "Shivam Kumar Tiwari", role: "President", initials: "ST" },
  { name: "Alka Singh", role: "Vice-President", initials: "AS" },
  { name: "Mohd Humza", role: "General Secretary", initials: "MH" },
  { name: "Radhika Yadav", role: "Marketing & PR Head", initials: "RY" },
  { name: "Aditya Raj", role: "Events & Operations Lead", initials: "AR" },
  { name: "Priyanchal Soni", role: "Technical Lead", initials: "PS" },
] as const;

export const PARTNERS = [
  "Google",
  "Microsoft",
  "AWS",
  "GitHub",
  "Startup India",
  "MSME",
  "Incubation Hub",
  "Angel Network",
] as const;

export const GALLERY = [
  { tag: "Launch day", span: "lg" },
  { tag: "Planning", span: "sm" },
  { tag: "Campus", span: "sm" },
  { tag: "Workshop", span: "md" },
  { tag: "Team huddle", span: "md" },
  { tag: "Pitch prep", span: "sm" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "E-Cell turned a notebook sketch into a team with deadlines, mentors, and real ambition.",
    name: "Aanya Mehra",
    role: "Student Founder",
  },
  {
    quote:
      "The pitch nights here are sharper than most early-stage demo days I've seen.",
    name: "Rohan Kapoor",
    role: "Mentor",
  },
  {
    quote:
      "You don't wait for permission — you ship, learn, and come back stronger.",
    name: "Ishaan Verma",
    role: "Core Member",
  },
] as const;
