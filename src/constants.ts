import { LucideIcon, Utensils, Laptop, Briefcase, GraduationCap, Heart, Award, ShieldCheck, Users, Globe } from "lucide-react";

export const IMAGES = {
  hero: "/juan-david.jpg",
  family: "/familia-raices.jpg",
  purpose: "/proposito-impacto.jpg",
  scholarship: "/beca-ecopetrol.jpg",
  placeholder: "https://picsum.photos/seed/vibrant/1920/1080"
};

export const ESSAY_CHAPTERS = [
  {
    id: "raices",
    title: "Raíces",
    subtitle: "Capítulo 01",
    icon: "Users",
    content: "Crecí entendiendo algo simple pero poderoso: las cosas no siempre se miden por su tamaño, sino por su impacto. Mis padres tienen trabajos que para muchos pueden parecer sencillos. Sin embargo, cada día me demuestran que el esfuerzo, la honestidad y la empatía pueden cambiar la vida de otros.",
    details: [
      "Mi madre trabajó durante muchos años en casas de familia hasta que decidió hacer todo lo posible por estudiar una técnica. Para algunos podría parecer algo pequeño, pero para ella y para toda nuestra familia fue un motivo de orgullo inmenso. Fue el momento en que dejó de llegar a casa llorando por el dolor que le causaban las largas jornadas de trabajo.",
      "Mi padre, por su parte, es un hombre profundamente inteligente, forjado por la experiencia del tiempo y de la vida. Solo pudo estudiar hasta sexto grado, pero posee conocimientos y una capacidad de análisis que muchas veces no tienen personas con títulos universitarios. Sin embargo, por no tener un diploma, le ha tocado esforzarse el doble."
    ],
    accent: "bg-rose-50 text-rose-600 border-rose-100"
  },
  {
    id: "proposito",
    title: "El Camino de la Educación",
    subtitle: "Capítulo 02",
    icon: "GraduationCap",
    content: "Con sus historias y sacrificios, ellos decidieron enseñarme un camino diferente: el de la educación. No quiero ser como ellos; quiero ser muchísimo mejor. No porque no sean suficientes, sino porque con tan poco lograron darme tanto. Me enseñaron que el esfuerzo y el conocimiento tienen valor, y que la verdadera grandeza no está en lo que uno posee, sino en lo que uno aporta.",
    details: [
      "Me interesan profundamente la gastronomía, los negocios, la comunicación y las ciencias computacionales, porque la comida, la cultura, la ciencia y las historias tienen un poder enorme para unir a las personas, como ocurre en mi familia. La gastronomía y los negocios no son solo cocinar o administrar un restaurante. Son identidad, comunidad y memoria que atraviesa generaciones."
    ],
    accent: "bg-blue-50 text-blue-600 border-blue-100"
  },
  {
    id: "identidad",
    title: "Identidad - Superación",
    subtitle: "Capítulo 03",
    icon: "Heart",
    content: "Estos logros nacen de mi inconformidad con muchas cosas de mi entorno y conmigo mismo. Ser gay, incluso sin decirlo, pesaba ante los ojos de muchas personas, generando una lucha tanto interna como externa. Aun así, hice todo lo posible por demostrar que mi valor está en mi mente y en mi corazón.",
    details: [
      "Aspiro a que mi recorrido académico y profesional no sea solamente un logro personal, sino un camino que inspire esperanza. En un país como Colombia, donde muchas veces se habla más de los problemas que de las soluciones, no quiero aportar un simple granito de arena; quiero aportar una montaña capaz de construir algo mejor."
    ],
    accent: "bg-purple-50 text-purple-600 border-purple-100"
  },
  {
    id: "vision",
    title: "Visión de Futuro",
    subtitle: "Capítulo 04",
    icon: "Target",
    content: "Esta beca representa mucho más que apoyo económico: es la posibilidad de transformar esfuerzo en oportunidades reales. Me permitiría dedicarme a estudiar, investigar y crear proyectos con impacto social. Mi compromiso académico es profundo, porque sé que el conocimiento es una de las herramientas más poderosas que existen.",
    details: [
      "Mi visión no es solo graduarme, sino convertirme en un agente de cambio que utilice la tecnología y la gestión para mejorar la calidad de vida de quienes, como mis padres, trabajan incansablemente sin el reconocimiento que merecen."
    ],
    accent: "bg-emerald-50 text-emerald-600 border-emerald-100"
  },
  {
    id: "compromiso",
    title: "Mi Compromiso Social",
    subtitle: "Capítulo 05",
    icon: "ShieldCheck",
    content: "Aspiro a que mi recorrido académico y profesional no sea solamente un logro personal, sino un camino que inspire esperanza. En un país como Colombia, donde muchas veces se habla más de los problemas que de las soluciones, no quiero aportar un simple granito de arena; quiero aportar una montaña capaz de construir algo mejor.",
    details: [
      "Esta beca representa mucho más que apoyo económico: es la posibilidad de transformar esfuerzo en oportunidades reales. Me permitiría dedicarme a estudiar, investigar y crear proyectos con impacto social. Mi compromiso académico es profundo, porque sé que el conocimiento es una de las herramientas más poderosas que existen."
    ],
    accent: "bg-amber-50 text-amber-600 border-amber-100"
  }
];

export const ESSAY_CONTENT = {
  intro: "Crecí entendiendo algo simple pero poderoso: las cosas no siempre se miden por su tamaño, sino por su impacto. Mis padres tienen trabajos que para muchos pueden parecer sencillos. Sin embargo, cada día me demuestran que el esfuerzo, la honestidad y la empatía pueden cambiar la vida de otros.",
  familyStory: [
    "Mi madre trabajó durante muchos años en casas de familia hasta que decidió hacer todo lo posible por estudiar una técnica. Para algunos podría parecer algo pequeño, pero para ella y para toda nuestra familia fue un motivo de orgullo inmenso. Fue el momento en que dejó de llegar a casa llorando por el dolor que le causaban las largas jornadas de trabajo.",
    "Mi padre, por su parte, es un hombre profundamente inteligente, forjado por la experiencia del tiempo y de la vida. Solo pudo estudiar hasta sexto grado, pero posee conocimientos y una capacidad de análisis que muchas veces no tienen personas con títulos universitarios. Sin embargo, por no tener un diploma, le ha tocado esforzarse el doble."
  ],
  purpose: "Con sus historias y sacrificios, ellos decidieron enseñarme un camino diferente: el de la educación. No quiero ser como ellos; quiero ser muchísimo mejor. No porque no sean suficientes, sino porque con tan poco lograron darme tanto. Me enseñaron que el esfuerzo y el conocimiento tienen valor, y que la verdadera grandeza no está en lo que uno posee, sino en lo que uno aporta.",
  academicInterests: "Me interesan profundamente la gastronomía, los negocios, la comunicación y las ciencias computacionales, porque la comida, la cultura, la ciencia y las historias tienen un poder enorme para unir a las personas, como ocurre en mi familia. La gastronomía y los negocios no son solo cocinar o administrar un restaurante. Son identidad, comunidad y memoria que atraviesa generaciones.",
  achievements: [
    {
      title: "Contralor Estudiantil",
      description: "Promoviendo la participación y la responsabilidad dentro de mi institución."
    },
    {
      title: "Jóvenes Constructores de Paz",
      description: "Taller en la Universidad Cooperativa de Colombia que impulsa el liderazgo juvenil, la empatía y la cooperación."
    },
    {
      title: "Hack 4 Future Hackathon 2025",
      description: "Primer lugar a nivel nacional en ciberseguridad digital, organizado por SENACTIC, el SENA y la OIT, y ganadores de un premio Juventud"
    },
    {
      title: "Colombia 5.0",
      description: "Uno de los cinco primeros lugares en la Universidad de Antioquia."
    }
  ],
  personalStruggle: "Estos logros nacen de mi inconformidad con muchas cosas de mi entorno y conmigo mismo. Ser gay, incluso sin decirlo, pesaba ante los ojos de muchas personas, generando una lucha tanto interna como externa. Aun así, hice todo lo posible por demostrar que mi valor está en mi mente y en mi corazón.",
  futureVision: "Aspiro a que mi recorrido académico y profesional no sea solamente un logro personal, sino un camino que inspire esperanza. En un país como Colombia, donde muchas veces se habla más de los problemas que de las soluciones, no quiero aportar un simple granito de arena; quiero aportar una montaña capaz de construir algo mejor.",
  scholarshipMeaning: "Esta beca representa mucho más que apoyo económico: es la posibilidad de transformar esfuerzo en oportunidades reales. Me permitiría dedicarme a estudiar, investigar y crear proyectos con impacto social. Mi compromiso académico es profundo, porque sé que el conocimiento es una de las herramientas más poderosas que existen."
};

export interface Interest {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export const INTERESTS: Interest[] = [
  {
    title: "Gastronomía",
    description: "Identidad, comunidad y memoria que atraviesa generaciones.",
    icon: Utensils,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Tecnología",
    description: "Ciencias computacionales y ciberseguridad para el futuro digital.",
    icon: Laptop,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Negocios",
    description: "Administración con visión global e impacto social.",
    icon: Briefcase,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Educación",
    description: "La herramienta más poderosa para transformar realidades.",
    icon: GraduationCap,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Impacto Social",
    description: "Construcción de paz, liderazgo y empatía comunitaria.",
    icon: Heart,
    color: "bg-red-100 text-red-600"
  }
];
