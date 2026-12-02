import anaAvatar from '../assets/avatars/ana.svg';
import carlosAvatar from '../assets/avatars/carlos.svg';
import marinaAvatar from '../assets/avatars/marina.svg';
import rafaelAvatar from '../assets/avatars/rafael.svg';
import juliaAvatar from '../assets/avatars/julia.svg';
import pedroAvatar from '../assets/avatars/pedro.svg';

export const MONTHS = ['Setembro/2026', 'Outubro/2026', 'Novembro/2026'];
export const SKILLS = ['Grammar', 'Vocabulary', 'Listening', 'Speaking', 'Reading', 'Writing'];
export const TARGET_SCORE = 60;

export const initialStudents = [
  { id: 'ana', name: 'Ana Beatriz Lima', level: 'B1', focus: 'Grammar', email: 'ana@askfor.project', avatar: anaAvatar },
  { id: 'carlos', name: 'Carlos Eduardo Souza', level: 'A2', focus: 'Listening', email: 'carlos@askfor.project', avatar: carlosAvatar },
  { id: 'marina', name: 'Marina Costa', level: 'B2', focus: 'Writing', email: 'marina@askfor.project', avatar: marinaAvatar },
  { id: 'rafael', name: 'Rafael Oliveira', level: 'A2', focus: 'Vocabulary', email: 'rafael@askfor.project', avatar: rafaelAvatar },
  { id: 'julia', name: 'Júlia Fernandes', level: 'B1', focus: 'Speaking', email: 'julia@askfor.project', avatar: juliaAvatar },
  { id: 'pedro', name: 'Pedro Henrique Alves', level: 'B2', focus: 'Reading', email: 'pedro@askfor.project', avatar: pedroAvatar },
];

const scoreMatrix = {
  ana: {
    Grammar: [52, 58, 67], Vocabulary: [72, 75, 78], Listening: [63, 65, 68],
    Speaking: [80, 82, 84], Reading: [76, 78, 80], Writing: [70, 72, 74],
  },
  carlos: {
    Grammar: [60, 62, 64], Vocabulary: [66, 68, 70], Listening: [55, 61, 59],
    Speaking: [63, 64, 66], Reading: [70, 72, 73], Writing: [61, 63, 65],
  },
  marina: {
    Grammar: [78, 80, 82], Vocabulary: [75, 78, 80], Listening: [82, 84, 86],
    Speaking: [79, 81, 83], Reading: [84, 86, 88], Writing: [68, 72, 78],
  },
  rafael: {
    Grammar: [62, 64, 66], Vocabulary: [44, 49, 57], Listening: [58, 60, 63],
    Speaking: [65, 67, 69], Reading: [61, 64, 66], Writing: [59, 62, 65],
  },
  julia: {
    Grammar: [75, 76, 78], Vocabulary: [72, 74, 76], Listening: [70, 72, 74],
    Speaking: [67, 65, 64], Reading: [78, 79, 81], Writing: [73, 75, 77],
  },
  pedro: {
    Grammar: [88, 90, 92], Vocabulary: [90, 92, 94], Listening: [89, 91, 93],
    Speaking: [93, 95, 97], Reading: [76, 80, 84], Writing: [86, 88, 90],
  },
};

export const initialAssessments = initialStudents.flatMap((student) =>
  SKILLS.flatMap((skill) =>
    MONTHS.map((month, index) => ({
      id: `${student.id}-${skill.toLowerCase()}-${index}`,
      studentId: student.id,
      skill,
      month,
      score: scoreMatrix[student.id][skill][index],
      observation: student.focus === skill ? 'Competência acompanhada como foco individual.' : '',
    })),
  ),
);

export const initialData = {
  students: initialStudents,
  assessments: initialAssessments,
  contacts: [],
};

export function cloneInitialData() {
  return JSON.parse(JSON.stringify(initialData));
}

export function normalizeText(value = '') {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .trim();
}
