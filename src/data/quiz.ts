import { Question, StyleResult } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "When a complex problem arises, what is your first instinct?",
    answers: [
      { text: "Take immediate command and direct the team on what to do.", style: "autocratic" },
      { text: "Call a meeting to gather everyone's input and reach a consensus.", style: "democratic" },
      { text: "Explain the 'big picture' and inspire the team to find an innovative solution.", style: "transformational" },
      { text: "Steer clear and trust that the team will handle it on their own terms.", style: "laissez-faire" },
      { text: "Ask each team member what they need from you to feel supported in solving it.", style: "servant" },
    ]
  },
  {
    id: 2,
    text: "How do you prefer to set deadlines for the team?",
    answers: [
      { text: "I set them strictly based on my own assessment of the project.", style: "autocratic" },
      { text: "We discuss the workload together and agree on a realistic date.", style: "democratic" },
      { text: "I set ambitious goals that challenge the team to exceed their limits.", style: "transformational" },
      { text: "I let the team tell me when they expect to be finished.", style: "laissez-faire" },
      { text: "I prioritize the team's well-being and adjust timelines to prevent burnout.", style: "servant" },
    ]
  },
  {
    id: 3,
    text: "What is your approach to providing feedback?",
    answers: [
      { text: "Direct, corrective, and focused on following my specific instructions.", style: "autocratic" },
      { text: "Two-way dialogue where we both share observations and goals.", style: "democratic" },
      { text: "Focused on personal growth and how the work contributes to the vision.", style: "transformational" },
      { text: "Rarely given; I assume the team knows what they are doing correctly.", style: "laissez-faire" },
      { text: "Focused on empowerment, asking how I can support their improvement.", style: "servant" },
    ]
  },
  {
    id: 4,
    text: "How do you motivate a team member who is underperforming?",
    answers: [
      { text: "Remind them of the consequences of not meeting expectations.", style: "autocratic" },
      { text: "Ask them to identify the hurdles and solve them collaboratively.", style: "democratic" },
      { text: "Re-ignite their passion by reminding them of the impact of their work.", style: "transformational" },
      { text: "Leave them be; everyone has ups and downs in productivity.", style: "laissez-faire" },
      { text: "Sit down with them to listen and provide the resources they need to thrive.", style: "servant" },
    ]
  },
  {
    id: 5,
    text: "Which of these best describes your role in the team?",
    answers: [
      { text: "The primary decision-maker and director.", style: "autocratic" },
      { text: "The facilitator and moderator of group efforts.", style: "democratic" },
      { text: "The visionary and source of inspiration.", style: "transformational" },
      { text: "An observer who provides resources only when asked.", style: "laissez-faire" },
      { text: "A supporter who works to help others succeed.", style: "servant" },
    ]
  },
  {
    id: 6,
    text: "In a high-pressure crisis, you are most likely to:",
    answers: [
      { text: "Take total control and give rapid-fire orders.", style: "autocratic" },
      { text: "Check in with key contributors briefly before deciding a path forward.", style: "democratic" },
      { text: "Lead from the front, showing courage and asking for total commitment.", style: "transformational" },
      { text: "Give the team space to use their expertise without interference.", style: "laissez-faire" },
      { text: "Absorb the stress for the team and focus on keeping them calm and safe.", style: "servant" },
    ]
  },
  {
    id: 7,
    text: "When assigning tasks, you typically:",
    answers: [
      { text: "Assign specifically what needs to be done and how.", style: "autocratic" },
      { text: "Ask team members which parts of the project they feel best suited for.", style: "democratic" },
      { text: "Frame the task as a challenge to learn a new skill.", style: "transformational" },
      { text: "Hand out the objective and let them handle the execution entirely.", style: "laissez-faire" },
      { text: "Assign tasks that help individuals reach their personal development goals.", style: "servant" },
    ]
  },
  {
    id: 8,
    text: "How do you handle innovation and new ideas?",
    answers: [
      { text: "I vet all ideas personally; only those that fit my plan proceed.", style: "autocratic" },
      { text: "I host brainstorming sessions where everyone's voice is equal.", style: "democratic" },
      { text: "I constantly push the team to think 'outside the box' and take risks.", style: "transformational" },
      { text: "I expect the team to innovate on their own time if they think it's needed.", style: "laissez-faire" },
      { text: "I create a safe environment where no idea is bad and people feel heard.", style: "servant" },
    ]
  },
  {
    id: 9,
    text: "What is your primary goal as a leader?",
    answers: [
      { text: "To ensure the organization's objectives are met efficiently.", style: "autocratic" },
      { text: "To build a strong, collaborative, and communicative team.", style: "democratic" },
      { text: "To transform the team and reach a new level of excellence.", style: "transformational" },
      { text: "To provide the right environment for talented people to work freely.", style: "laissez-faire" },
      { text: "To serve the team and help each individual reach their full potential.", style: "servant" },
    ]
  },
  {
    id: 10,
    text: "If you left the team today, what would happen?",
    answers: [
      { text: "The team would be lost without a clear directive.", style: "autocratic" },
      { text: "The team would continue making decisions together as a unit.", style: "democratic" },
      { text: "The team would miss the inspiration but keep the momentum for change.", style: "transformational" },
      { text: "Nothing would change; they are already independent.", style: "laissez-faire" },
      { text: "The team would feel a loss of support but would be strong and empowered.", style: "servant" },
    ]
  }
];

export const RESULTS: Record<string, StyleResult> = {
  autocratic: {
    id: "autocratic",
    name: "The Autocratic Leader",
    description: "You thrive on efficiency and clear direction. You take full responsibility for decisions and expect the team to follow your lead.",
    longDescription: "Autocratic leadership, also known as authoritarian leadership, is a style characterized by individual control over all decisions and little input from group members. Autocratic leaders typically make choices based on their ideas and judgments and rarely accept advice from followers. This style is most effective in situations where a team needs a results-driven leader to keep things on track or during a crisis where quick, decisive action is paramount.",
    qualities: ["Decisive", "Strong Authority", "Clear Expectations", "Task-Oriented", "Direct Communication"],
    pros: ["Fast decision-making", "Clear chain of command", "High productivity in simple tasks", "Effective in high-stress crises"],
    cons: ["Can discourage team creativity", "May lead to low morale over time", "Over-dependence on the leader", "Higher risk of burnout for the leader"],
    imageSeed: "command-center"
  },
  democratic: {
    id: "democratic",
    name: "The Democratic Leader",
    description: "You believe that the best ideas come from the group. You value collaboration, consensus, and making sure everyone feels heard.",
    longDescription: "Democratic leadership, or participative leadership, is a style where members of the group take a more participative role in the decision-making process. Everyone is given the opportunity to participate, ideas are exchanged freely, and discussion is encouraged. Although the democratic leader is still there to guide the group, they allow the group to impact the final outcome, resulting in higher commitment and team satisfaction.",
    qualities: ["Collaborative", "Inclusive", "Fair", "Relationship-Builder", "Open-Minded"],
    pros: ["Higher team morale", "Diverse perspectives lead to better solutions", "Increased commitment to goals", "Stronger team bonds"],
    cons: ["Decision-making can be slow", "May lead to conflict if consensus isn't reached", "Less effective in purely deadline-driven crises", "Requires high-level communication skills"],
    imageSeed: "collaborative-meeting"
  },
  transformational: {
    id: "transformational",
    name: "The Transformational Leader",
    description: "You are a visionary who inspires others to achieve more than they thought possible. You focus on change and growth.",
    longDescription: "Transformational leadership is a style where leaders encourage, inspire, and motivate employees to innovate and create change that will help grow and shape the future success of the company. This is accomplished by setting an example at the executive level through a strong sense of corporate culture, employee ownership, and independence in the workplace. You focus on the 'why' rather than just the 'what'.",
    qualities: ["Inspirational", "Visionary", "Charismatic", "Change-Agent", "Intellectually Stimulating"],
    pros: ["Highly motivating for the team", "Promotes long-term growth and innovation", "Builds a strong, shared vision", "Reduces turnover by engaging employees"],
    cons: ["Can be emotionally exhausting", "May lose sight of day-to-day details", "Requires high levels of trust", "Pressure to constantly perform and inspire"],
    imageSeed: "visionary-horizon"
  },
  "laissez-faire": {
    id: "laissez-faire",
    name: "The Laissez-Faire Leader",
    description: "You trust your team's expertise and stay out of their way. You provide resources and then let the experts do their work.",
    longDescription: "Laissez-faire leadership, also known as delegative leadership, is a type of leadership style in which leaders are hands-off and allow group members to make the decisions. Researchers have found that this is generally the leadership style that leads to the lowest productivity among group members. However, it can be extremely effective in groups comprised of highly skilled, self-motivated experts who require autonomy.",
    qualities: ["Trusting", "Hands-Off", "Empowering", "Resource-Provider", "Independent"],
    pros: ["Allows for maximum autonomy", "Fosters rapid innovation among experts", "Reduces micromanagement stress", "Encourages personal responsibility"],
    cons: ["Can result in lack of direction", "Potential for team fragmentation", "Low productivity with inexperienced teams", "Accountability can become blurred"],
    imageSeed: "open-workspace"
  },
  servant: {
    id: "servant",
    name: "The Servant Leader",
    description: "You put the needs of your team first. Your focus is on the personal and professional growth of each individual.",
    longDescription: "Servant leadership is a leadership philosophy in which the main goal of the leader is to serve. This is different from traditional leadership where the leader's main focus is the thriving of their company or organizations. A servant leader shares power, puts the needs of the employees first, and helps people develop and perform as highly as possible. Your influence comes from high trust and moral authority rather than title.",
    qualities: ["Empathetic", "Humility", "Supportive", "Empowering", "Community-Focused"],
    pros: ["Extremely high team loyalty", "Promotes a deep culture of trust", "Decentralizes power effectively", "Supports long-term individual growth"],
    cons: ["Decision-making can be very slow", "Can be perceived as 'weak' in competitive environments", "Significant personal time investment", "Risk of being taken advantage of"],
    imageSeed: "supportive-hands"
  }
};
