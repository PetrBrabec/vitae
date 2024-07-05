import { z } from 'zod';

export type PersonalInformation = z.infer<typeof PersonalInformationSchema>;
export const PersonalInformationSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  phone: z.string(),
  linkedin: z.string().optional(),
  website: z.string().optional(),
  summary: z.string()
});

export type VitaItem = z.infer<typeof VitaItemSchema>;
export const VitaItemSchema = z.object({
  id: z.string(),
  type: z.enum(['education', 'professional', 'project', 'course', 'activity', 'other']),
  title: z.string(),
  startDate: z.date(),
  endDate: z.date().optional(),
  description: z.string(),
  data: z.record(z.any()).optional() // JSON field for type-specific data
});

export type Skill = z.infer<typeof SkillSchema>;
export const SkillSchema = z.object({
  id: z.string(),
  name: z.string()
});

export type VitaItemSkill = z.infer<typeof VitaItemSkillSchema>;
export const VitaItemSkillSchema = z.object({
  id: z.string(),
  stepItemId: z.string(),
  skillId: z.string()
});

export type Vita = z.infer<typeof VitaSchema>;
export const VitaSchema = z.object({
  id: z.string(),
  personalInformation: PersonalInformationSchema,
  path: z.array(VitaItemSchema),
  skills: z.array(SkillSchema),
  stepItemSkills: z.array(VitaItemSkillSchema)
});