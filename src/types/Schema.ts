import { z } from 'zod';

// Personal Information

export type Contact = z.infer<typeof ContactSchema>;
export const ContactSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['email', 'phone', 'linkedin', 'telegram', 'whatsapp']).or(z.string()),
  value: z.string()
});

export type VitaPersonalInformation = z.infer<typeof VitaPersonalInformationSchema>;
export const VitaPersonalInformationSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  contacts: z.array(ContactSchema),
});

// Vita Section

export type VitaSection = z.infer<typeof VitaSectionSchema>;
export const VitaSectionSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  machineName: z.string(),
  content: z.string().describe('Markdown content of the section'),
});

// Vita Item

export const VitaItemBaseSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  startDate: z.date(),
  endDate: z.date().optional(),
});

export type VitaItem = z.infer<typeof VitaItemSchema>;
export const VitaItemSchema = z.discriminatedUnion('type', [
  VitaItemBaseSchema.extend({
    type: z.enum(['professional', 'course', 'activity', 'other']),
    data: z.record(z.string(), z.any()).optional() // JSON field for type-specific data
  }),
  VitaItemBaseSchema.extend({
    type: z.literal('project'),
    data: z.object({
      projectUrl: z.string().url().optional(),
      projectDescription: z.string()
    })
  }),
  VitaItemBaseSchema.extend({
    type: z.literal('education'),
    data: z.object({
      fieldOfStudy: z.string(),
      level: z.enum(['high_school', 'bachelor', 'master', 'phd', 'mba']).or(z.string())
    })
  }),
]);

// Skill
export type VitaSkill = z.infer<typeof VitaSkillSchema>;
export const VitaSkillSchema = z.object({
  id: z.string().uuid(),
  name: z.string()
});

export type VitaItemSkill = z.infer<typeof VitaItemSkillSchema>;
export const VitaItemSkillSchema = z.object({
  id: z.string().uuid(),
  vitaItemId: z.string(),
  vitaSkillId: z.string()
});

// Vertical
export type VitaVertical = z.infer<typeof VitaVerticalSchema>;
export const VitaVerticalSchema = z.object({
  id: z.string().uuid(),
  name: z.string()
});

export type VitaItemVertical = z.infer<typeof VitaItemVerticalSchema>;
export const VitaItemVerticalSchema = z.object({
  id: z.string().uuid(),
  vitaItemId: z.string(),
  vitaVerticalId: z.string()
});

// Organization
export type VitaOrganization = z.infer<typeof VitaOrganizationSchema>;
export const VitaOrganizationSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  url: z.string().url().optional()
});

export type VitaItemOrganization = z.infer<typeof VitaItemOrganizationSchema>;
export const VitaItemOrganizationSchema = z.object({
  id: z.string().uuid(),
  vitaItemId: z.string(),
  vitaOrganizationId: z.string()
});

// Vita

export type Vita = z.infer<typeof VitaSchema>;
export const VitaSchema = z.object({
  id: z.string().uuid(),
  personalInformation: VitaPersonalInformationSchema,
  title: z.string(),
  vitaSections: z.array(VitaSectionSchema),
  vitaItems: z.array(VitaItemSchema),
  vitaSkills: z.array(VitaSkillSchema),
  vitaVerticals: z.array(VitaVerticalSchema),
  vitaOrganizations: z.array(VitaOrganizationSchema),
  vitaItemSkills: z.array(VitaItemSkillSchema),
  vitaItemVerticals: z.array(VitaItemVerticalSchema),
  vitaItemOrganization: z.array(VitaItemOrganizationSchema),
});

export const defaultVita: Vita = {
  id: '1',
  title: 'Software Engineer',
  personalInformation: {
    firstName: 'John',
    lastName: 'Doe',
    contacts: [
      {
        id: '1',
        type: 'email',
        value: 'john.doe@email.com',
      },
    ],
  },
  vitaSections: [
    {
      id: '2', title: 'Summary', machineName: 'summary', content: `- Skilled in full-stack development, solution architecture, and team leadership.  
- Deep understanding of business processes, strong candidate for tech co-founder.  
- Prefers greenfield and leadership roles; excels in solo and small team development.  
- Known for remarkable development speed and helpful insights.  
- Empowers company processes with impactful changes that enhance efficiency.`
    },
    { id: '3', title: 'Story', machineName: 'story', content: 'I began coding at 14 in 2010 and quickly turned professional. By 15, I developed a Facebook app for organizing sports and games, which introduced me to development and business. This experience led to my exciting role, starting at 19, as a Co-Founder and soon CTO of Daytrip, where I built a platform for a premium service connecting local guides with travelers, making their journey from A to B a wonderful, stress-free experience. Seeking further experience, I joined a startup, Strafos, focusing on the digitalization of the private jet industry. Soon after, with my profound understanding of the tech startup ecosystem, I worked on my cloud platform for running LM algorithms. Later, I explored the corporate environment in two companies, one of them being 4Finance, where I introduced and implemented a solution that reduced development costs significantly. Known for blending technical skills with business acumen, I excel in customer engagement, KPI optimization, and user-centric solutions, which I leveraged very well in my last company, Upskill, focused on bringing the best talent to the best opportunities. My journey is marked by a passion for innovation and technology.' },
  ],
  vitaItems: [
    {
      id: "path1",
      type: "project",
      title: "Full Stack Engineer & Lead Solutions Architect",
      description: "Built the entire system from the ground up. Designed the core software architecture and developed a beta version ready for user onboarding within the first month. Improved the user experience, tested different business strategies using A/B testing, and incorporated AI to make users' lives easier.",
      startDate: new Date("2023-05-01"),
      endDate: new Date("2024-04-01"),
      data: {
        projectDescription: "Upskill helps campus recruiters find and engage talent through resume feedback."
      }
    },
    {
      id: "path2",
      type: "project",
      title: "Front-end Lead & Architect",
      description: "Designed a solution for sharing application logic and components among different products across the world. Led a team of 4 developers to implement the solution, now used for multiple products across Europe.",
      startDate: new Date("2022-03-01"),
      endDate: new Date("2023-04-01"),
      data: {
        projectDescription: "4finance operates a portfolio of market-leading brands offering financial products to millions of customers."
      }
    },
    {
      id: "path3",
      type: "project",
      title: "Co-Founder & Chief Technology Officer",
      description: "Built the entire platform including backend that takes care of running algorithms, payment subscriptions, handling users, their workflows, and offering a public API. The client web application offered complete self-service with an introduction wizard to help users get oriented within the app.",
      startDate: new Date("2021-10-01"),
      endDate: new Date("2022-02-01"),
      data: {
        projectDescription: "Platform focused on providing data scientists a place to run their algorithms."
      }
    },
    {
      id: "path4",
      type: "project",
      title: "Senior Software Engineer",
      description: "Worked as part of an agile team to make the application accessible to all people, regardless of disability type or impairment severity. Created UI components, resolved app bugs, and wrote automated tests.",
      startDate: new Date("2020-10-01"),
      endDate: new Date("2021-09-01"),
      data: {
        projectDescription: "Application for communication between teachers, students and parents."
      }
    },
    {
      id: "path5",
      type: "project",
      title: "Full Stack Engineer",
      description: "Focused on jet trip optimization, considering gas prices and fees at different airports within a team of four developers.",
      startDate: new Date("2019-10-01"),
      endDate: new Date("2020-09-01"),
      data: {
        projectDescription: "Platform for optimization and management of private jet companies."
      }
    },
    {
      id: "path6",
      type: "project",
      title: "Co-Founder & Chief Technology Officer",
      description: "Developed the entire platform using Typescript, Node.js, and React.js. Switched to team-lead role for 5 developers and later took the position of CTO.",
      startDate: new Date("2015-08-01"),
      endDate: new Date("2019-01-01"),
      data: {
        projectDescription: "Daytrip turns inter-city transfers into memorable travel experiences. Connects travelers with local drivers who will take them from one city to the next. Currently in 70+ countries across 4 continents with a network of 3,000+ drivers."
      }
    },
    {
      id: "path7",
      type: "project",
      title: "Web Developer",
      description: "Helped with Front-End using SCSS, vanilla JS, and HTML.",
      startDate: new Date("2015-07-01"),
      endDate: new Date("2015-09-01"),
      data: {
        projectDescription: "The app is oriented on teaching how to write using all ten fingers on the keyboard in a gamified way."
      }
    },
    {
      id: "path8",
      type: "project",
      title: "Web Developer",
      description: "Worked with HTML, CSS, PHP, Javascript, and later React.js. Developed WordPress and its eCommerce plugin for a desk-games database.",
      startDate: new Date("2014-05-01"),
      endDate: new Date("2015-09-01"),
      data: {
        projectDescription: "SoftGate gave me an opportunity to be a part of an awesome team at the age of seventeen. This was my first big experience working in a company in office means."
      }
    },
    {
      id: "path9",
      type: "project",
      title: "Web Developer",
      description: "Did basic Front-End work using HTML, CSS, and JS. Learned PHP and back-end development.",
      startDate: new Date("2013-08-01"),
      endDate: new Date("2014-03-01"),
      data: {
        projectDescription: "My first official client was a small company focused on a website delivery and I did basic Front-End work using HTML, CSS, and JS but also got an opportunity to learn PHP and Back-End thinking."
      }
    },
    {
      id: "path10",
      type: "education",
      title: "High School",
      description: "Studied core concepts of Information Technology.",
      startDate: new Date("2012-01-01"),
      endDate: new Date("2016-01-01"),
      data: {
        fieldOfStudy: "Information Technology",
        level: "high_school",
      }
    }
  ],
  vitaVerticals: [
    {
      id: 'background1',
      name: 'Hiring'
    },
    {
      id: 'background2',
      name: 'Education'
    },
    {
      id: 'background3',
      name: 'Travel'
    },
    {
      id: 'background4',
      name: 'Logistics'
    },
    {
      id: 'background5',
      name: 'Finance'
    },
    {
      id: 'background6',
      name: 'SaaS'
    },
    {
      id: 'background7',
      name: 'Ecommerce'
    }
  ],
  vitaSkills: [
    { id: "skill1", name: "Project Management" },
    { id: "skill2", name: "Solution Architecture" },
    { id: "skill3", name: "User Experience (UX)" },
    { id: "skill4", name: "TypeScript" },
    { id: "skill5", name: "Next.js" },
    { id: "skill6", name: "TRPC" },
    { id: "skill7", name: "PostgreSQL" },
    { id: "skill8", name: "S3" },
    { id: "skill9", name: "React.js" },
    { id: "skill10", name: "Mantine" },
    { id: "skill11", name: "CI/CD" },
    { id: "skill12", name: "Cypress" },
    { id: "skill13", name: "Figma" },
    { id: "skill14", name: "PostHog" },
    { id: "skill15", name: "Linear.app" },
    { id: "skill16", name: "Sentry" },
    { id: "skill17", name: "Docker" },
    { id: "skill18", name: "LLM" },
    { id: "skill19", name: "Team Leadership" },
    { id: "skill20", name: "Agile Methodologies" },
    { id: "skill21", name: "Node.js" },
    { id: "skill22", name: "Webpack" },
    { id: "skill23", name: "React Native" },
    { id: "skill24", name: "AWS" },
    { id: "skill25", name: "SQL" },
    { id: "skill26", name: "Unit Testing" },
    { id: "skill27", name: "Test Automation" },
    { id: "skill28", name: "BrowserStack" },
    { id: "skill29", name: "Percy.io" },
    { id: "skill30", name: "smartlook.com" },
    { id: "skill31", name: "TypeORM" },
    { id: "skill32", name: "GraphQL" },
    { id: "skill33", name: "xState" },
    { id: "skill34", name: "Typestyle" },
    { id: "skill35", name: "Pulumi" },
    { id: "skill36", name: "Stripe" },
    { id: "skill37", name: "Mocha" },
    { id: "skill38", name: "Storybook" },
    { id: "skill39", name: ".NET Framework" },
    { id: "skill40", name: "C#" },
    { id: "skill41", name: "HTML" },
    { id: "skill42", name: "CSS" },
    { id: "skill43", name: "JavaScript" },
    { id: "skill44", name: "PHP" },
    { id: "skill45", name: "WordPress" }
  ],
  vitaOrganizations: [
    { id: "org1", name: "upskill", url: "https://connectupskill.com" },
    { id: "org2", name: "4finance", url: "https://4finance.com" },
    { id: "org3", name: "AlgOps" },
    { id: "org4", name: "EPAM Systems", url: "https://epam.com" },
    { id: "org5", name: "strafos" },
    { id: "org6", name: "Daytrip", url: "https://daytrip.com" },
    { id: "org7", name: "Psaní Hravě CZ + SK" },
    { id: "org8", name: "SoftGate, SoftGate Systems" },
    { id: "org9", name: "CK Studio s.r.o." }
  ],
  vitaItemSkills: [
    { id: "vis1", vitaItemId: "path1", vitaSkillId: "skill1" },
    { id: "vis2", vitaItemId: "path1", vitaSkillId: "skill2" },
    { id: "vis3", vitaItemId: "path1", vitaSkillId: "skill3" },
    { id: "vis4", vitaItemId: "path1", vitaSkillId: "skill4" },
    { id: "vis5", vitaItemId: "path1", vitaSkillId: "skill5" },
    { id: "vis6", vitaItemId: "path1", vitaSkillId: "skill6" },
    { id: "vis7", vitaItemId: "path1", vitaSkillId: "skill7" },
    { id: "vis8", vitaItemId: "path1", vitaSkillId: "skill8" },
    { id: "vis9", vitaItemId: "path1", vitaSkillId: "skill9" },
    { id: "vis10", vitaItemId: "path1", vitaSkillId: "skill10" },
    { id: "vis11", vitaItemId: "path1", vitaSkillId: "skill11" },
    { id: "vis12", vitaItemId: "path1", vitaSkillId: "skill12" },
    { id: "vis13", vitaItemId: "path1", vitaSkillId: "skill13" },
    { id: "vis14", vitaItemId: "path1", vitaSkillId: "skill14" },
    { id: "vis15", vitaItemId: "path1", vitaSkillId: "skill15" },
    { id: "vis16", vitaItemId: "path1", vitaSkillId: "skill16" },
    { id: "vis17", vitaItemId: "path1", vitaSkillId: "skill17" },
    { id: "vis18", vitaItemId: "path1", vitaSkillId: "skill18" },

    { id: "vis19", vitaItemId: "path2", vitaSkillId: "skill2" },
    { id: "vis20", vitaItemId: "path2", vitaSkillId: "skill19" },
    { id: "vis21", vitaItemId: "path2", vitaSkillId: "skill20" },
    { id: "vis22", vitaItemId: "path2", vitaSkillId: "skill4" },
    { id: "vis23", vitaItemId: "path2", vitaSkillId: "skill21" },
    { id: "vis24", vitaItemId: "path2", vitaSkillId: "skill22" },
    { id: "vis25", vitaItemId: "path2", vitaSkillId: "skill23" },
    { id: "vis26", vitaItemId: "path2", vitaSkillId: "skill9" },
    { id: "vis27", vitaItemId: "path2", vitaSkillId: "skill24" },
    { id: "vis28", vitaItemId: "path2", vitaSkillId: "skill25" },
    { id: "vis29", vitaItemId: "path2", vitaSkillId: "skill11" },
    { id: "vis30", vitaItemId: "path2", vitaSkillId: "skill26" },
    { id: "vis31", vitaItemId: "path2", vitaSkillId: "skill27" },
    { id: "vis32", vitaItemId: "path2", vitaSkillId: "skill12" },
    { id: "vis33", vitaItemId: "path2", vitaSkillId: "skill28" },
    { id: "vis34", vitaItemId: "path2", vitaSkillId: "skill29" },
    { id: "vis35", vitaItemId: "path2", vitaSkillId: "skill30" },

    { id: "vis36", vitaItemId: "path3", vitaSkillId: "skill2" },
    { id: "vis37", vitaItemId: "path3", vitaSkillId: "skill1" },
    { id: "vis38", vitaItemId: "path3", vitaSkillId: "skill20" },
    { id: "vis39", vitaItemId: "path3", vitaSkillId: "skill19" },
    { id: "vis40", vitaItemId: "path3", vitaSkillId: "skill4" },
    { id: "vis41", vitaItemId: "path3", vitaSkillId: "skill21" },
    { id: "vis42", vitaItemId: "path3", vitaSkillId: "skill31" },
    { id: "vis43", vitaItemId: "path3", vitaSkillId: "skill7" },
    { id: "vis44", vitaItemId: "path3", vitaSkillId: "skill32" },
    { id: "vis45", vitaItemId: "path3", vitaSkillId: "skill8" },
    { id: "vis46", vitaItemId: "path3", vitaSkillId: "skill33" },
    { id: "vis47", vitaItemId: "path3", vitaSkillId: "skill9" },
    { id: "vis48", vitaItemId: "path3", vitaSkillId: "skill34" },
    { id: "vis49", vitaItemId: "path3", vitaSkillId: "skill3" },
    { id: "vis50", vitaItemId: "path3", vitaSkillId: "skill17" },
    { id: "vis51", vitaItemId: "path3", vitaSkillId: "skill24" },
    { id: "vis52", vitaItemId: "path3", vitaSkillId: "skill11" },
    { id: "vis53", vitaItemId: "path3", vitaSkillId: "skill26" },
    { id: "vis54", vitaItemId: "path3", vitaSkillId: "skill27" },
    { id: "vis55", vitaItemId: "path3", vitaSkillId: "skill12" },
    { id: "vis56", vitaItemId: "path3", vitaSkillId: "skill35" },
    { id: "vis57", vitaItemId: "path3", vitaSkillId: "skill16" },
    { id: "vis58", vitaItemId: "path3", vitaSkillId: "skill15" },

    { id: "vis59", vitaItemId: "path4", vitaSkillId: "skill1" },
    { id: "vis60", vitaItemId: "path4", vitaSkillId: "skill2" },
    { id: "vis61", vitaItemId: "path4", vitaSkillId: "skill19" },
    { id: "vis62", vitaItemId: "path4", vitaSkillId: "skill20" },
    { id: "vis63", vitaItemId: "path4", vitaSkillId: "skill4" },
    { id: "vis64", vitaItemId: "path4", vitaSkillId: "skill7" },
    { id: "vis65", vitaItemId: "path4", vitaSkillId: "skill32" },
    { id: "vis66", vitaItemId: "path4", vitaSkillId: "skill21" },
    { id: "vis67", vitaItemId: "path4", vitaSkillId: "skill22" },
    { id: "vis68", vitaItemId: "path4", vitaSkillId: "skill23" },
    { id: "vis69", vitaItemId: "path4", vitaSkillId: "skill37" },
    { id: "vis70", vitaItemId: "path4", vitaSkillId: "skill12" },
    { id: "vis71", vitaItemId: "path4", vitaSkillId: "skill38" },
    { id: "vis72", vitaItemId: "path4", vitaSkillId: "skill9" },
    { id: "vis73", vitaItemId: "path4", vitaSkillId: "skill14" },
    { id: "vis74", vitaItemId: "path4", vitaSkillId: "skill17" },
    { id: "vis75", vitaItemId: "path4", vitaSkillId: "skill24" },
    { id: "vis76", vitaItemId: "path4", vitaSkillId: "skill11" },
    { id: "vis77", vitaItemId: "path4", vitaSkillId: "skill27" },
    { id: "vis78", vitaItemId: "path4", vitaSkillId: "skill26" },
    { id: "vis79", vitaItemId: "path4", vitaSkillId: "skill15" },

    { id: "vis80", vitaItemId: "path5", vitaSkillId: "skill1" },
    { id: "vis81", vitaItemId: "path5", vitaSkillId: "skill2" },
    { id: "vis82", vitaItemId: "path5", vitaSkillId: "skill19" },
    { id: "vis83", vitaItemId: "path5", vitaSkillId: "skill4" },
    { id: "vis84", vitaItemId: "path5", vitaSkillId: "skill21" },
    { id: "vis85", vitaItemId: "path5", vitaSkillId: "skill31" },
    { id: "vis86", vitaItemId: "path5", vitaSkillId: "skill7" },
    { id: "vis87", vitaItemId: "path5", vitaSkillId: "skill32" },
    { id: "vis88", vitaItemId: "path5", vitaSkillId: "skill9" },
    { id: "vis89", vitaItemId: "path5", vitaSkillId: "skill11" },
    { id: "vis90", vitaItemId: "path5", vitaSkillId: "skill27" },
    { id: "vis91", vitaItemId: "path5", vitaSkillId: "skill26" },
    { id: "vis92", vitaItemId: "path5", vitaSkillId: "skill12" },
    { id: "vis93", vitaItemId: "path5", vitaSkillId: "skill17" },

    { id: "vis94", vitaItemId: "path6", vitaSkillId: "skill2" },
    { id: "vis95", vitaItemId: "path6", vitaSkillId: "skill19" },
    { id: "vis96", vitaItemId: "path6", vitaSkillId: "skill1" },
    { id: "vis97", vitaItemId: "path6", vitaSkillId: "skill20" },
    { id: "vis98", vitaItemId: "path6", vitaSkillId: "skill4" },
    { id: "vis99", vitaItemId: "path6", vitaSkillId: "skill21" },
    { id: "vis100", vitaItemId: "path6", vitaSkillId: "skill31" },
    { id: "vis101", vitaItemId: "path6", vitaSkillId: "skill7" },
    { id: "vis102", vitaItemId: "path6", vitaSkillId: "skill32" },
    { id: "vis103", vitaItemId: "path6", vitaSkillId: "skill9" },
    { id: "vis104", vitaItemId: "path6", vitaSkillId: "skill11" },
    { id: "vis105", vitaItemId: "path6", vitaSkillId: "skill27" },
    { id: "vis106", vitaItemId: "path6", vitaSkillId: "skill26" },
    { id: "vis107", vitaItemId: "path6", vitaSkillId: "skill12" },
    { id: "vis108", vitaItemId: "path6", vitaSkillId: "skill17" },
    { id: "vis109", vitaItemId: "path6", vitaSkillId: "skill39" },
  ],
  vitaItemVerticals: [
    {
      id: 'vib1',
      vitaItemId: 'path1',
      vitaVerticalId: 'background1'
    },
    {
      id: 'vib2',
      vitaItemId: 'path2',
      vitaVerticalId: 'background5'
    },
    {
      id: 'vib3',
      vitaItemId: 'path3',
      vitaVerticalId: 'background6'
    },
    {
      id: 'vib4',
      vitaItemId: 'path4',
      vitaVerticalId: 'background2'
    },
    {
      id: 'vib5',
      vitaItemId: 'path5',
      vitaVerticalId: 'background4'
    },
    {
      id: 'vib6',
      vitaItemId: 'path5',
      vitaVerticalId: 'background3'
    },
    {
      id: 'vib7',
      vitaItemId: 'path6',
      vitaVerticalId: 'background4'
    },
    {
      id: 'vib8',
      vitaItemId: 'path6',
      vitaVerticalId: 'background3'
    },
  ],
  vitaItemOrganization: [
    { id: "vio1", vitaItemId: "path1", vitaOrganizationId: "org1" },
    { id: "vio2", vitaItemId: "path2", vitaOrganizationId: "org2" },
    { id: "vio3", vitaItemId: "path3", vitaOrganizationId: "org3" },
    { id: "vio4", vitaItemId: "path4", vitaOrganizationId: "org4" },
    { id: "vio5", vitaItemId: "path5", vitaOrganizationId: "org5" },
    { id: "vio6", vitaItemId: "path6", vitaOrganizationId: "org6" },
    { id: "vio7", vitaItemId: "path7", vitaOrganizationId: "org7" },
    { id: "vio8", vitaItemId: "path8", vitaOrganizationId: "org8" },
    { id: "vio9", vitaItemId: "path9", vitaOrganizationId: "org9" },
  ],
}