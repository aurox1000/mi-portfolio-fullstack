export type SkillLevel = 'domino' | 'aprendiendo' | 'basico';


export interface Skill {
  name: string;
  level: SkillLevel;
  /** Se muestra en el stack principal del Home. */
  featured?: boolean;
}

export const skills: Skill[] = [
  // domino
  { name: 'C#', level: 'domino', featured: true },
  { name: '.NET', level: 'domino', featured: true },
  { name: 'LINQ', level: 'domino' },
  { name: 'Blazor', level: 'domino', featured: true },
  { name: 'Radzen', level: 'domino' },
  { name: 'EF Core', level: 'domino' },
  { name: 'MySQL', level: 'domino' },
  { name: 'SQL Server', level: 'domino' },
  { name: 'PHP · MVC', level: 'domino' },

  // aprendiendo
  { name: 'React', level: 'aprendiendo', featured: true },
  { name: 'TypeScript', level: 'aprendiendo', featured: true },
  { name: 'Laravel', level: 'aprendiendo', featured: true },
  { name: 'Django', level: 'aprendiendo', featured: true },
  { name: 'Vue', level: 'aprendiendo', featured: true },
  { name: 'MongoDB', level: 'aprendiendo' },
  { name: 'Flutter · BLoC', level: 'aprendiendo', featured: true },

  // básico
  { name: 'Oracle', level: 'basico' },
  { name: 'Dapper', level: 'basico' },
  { name: 'Windows Forms', level: 'basico' },
  { name: 'Azure', level: 'basico' },
];