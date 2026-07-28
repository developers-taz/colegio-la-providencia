import { Noticia } from '../../core/models';

export const NOTICIAS_MOCK: Noticia[] = [
  {
    id: 1,
    slug: 'estudiantes-agropecuarios-obtienen-primer-lugar-feria-regional',
    titulo: 'Estudiantes Agropecuarios Obtienen Primer Lugar en Feria Regional',
    resumen: 'Alumnos de 4° medio de la especialidad Técnico Agropecuario lograron el primer lugar en la Feria de Ciencias Agrícolas de La Araucanía con su proyecto de cultivo hidropónico sustentable.',
    contenido: `Los estudiantes de 4° medio de la especialidad Técnico Agropecuario del Liceo Agrícola y Forestal Suizo La Providencia lograron una destacada actuación en la XIV Feria Regional de Ciencias Agrícolas realizada en Temuco.

El proyecto "Hidroponía Sustentable en Contexto Rural", desarrollado durante todo el año escolar, demostró cómo aplicar técnicas modernas de cultivo sin suelo adaptadas a la realidad de las pequeñas y medianas explotaciones agrícolas del sur de Chile.

El equipo estuvo integrado por los estudiantes Carolina Quintrileo, Héctor Painevilu y Matías Contreras, quienes fueron guiados por el profesor de Agropecuaria, señor Roberto Flores.

"Este logro demuestra que nuestros estudiantes están preparados para innovar y enfrentar los desafíos de la agricultura moderna", señaló la directora del establecimiento, señora María Isabel Aravena.

El proyecto pasará a representar la región en la competencia nacional que se realizará en enero del próximo año en la ciudad de Santiago.`,
    categoria: 'academico',
    imagen: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80&fit=crop',
    fecha: '2024-11-15',
    autor: 'Dirección Académica',
    destacada: true,
  },
  {
    id: 2,
    slug: 'visita-tecnica-empresa-forestal-mininco',
    titulo: 'Alumnos de Técnico Forestal Realizan Visita Técnica a Forestal Mininco',
    resumen: 'Estudiantes de 3° y 4° medio visitaron las operaciones forestales de Mininco en la zona de Traiguén, conociendo de primera mano las técnicas de silvicultura y cosecha mecanizada.',
    contenido: `En el marco del programa de vinculación con el mundo laboral, estudiantes de 3° y 4° medio de la especialidad Técnico Forestal realizaron una visita técnica a las instalaciones de Forestal Mininco en el sector cordillerano de la comuna de Traiguén.

Durante la jornada, los alumnos pudieron observar y participar en demostraciones de las principales operaciones forestales: plantación, poda, raleo y cosecha mecanizada mediante harvester y forwarder.

"Ver la maquinaria real en operación y conversar con los profesionales que trabajan día a día en el bosque fue una experiencia invaluable", comentó la alumna Valentina Huanca de 4° C.

El programa de visitas técnicas forma parte del modelo de alternancia que implementa el liceo, donde los estudiantes alternan períodos de clases en el establecimiento con experiencias en empresas del sector silvoagropecuario.`,
    categoria: 'academico',
    imagen: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80&fit=crop',
    fecha: '2024-10-28',
    autor: 'Unidad Técnica Pedagógica',
    destacada: false,
  },
  {
    id: 3,
    slug: 'banda-escolar-representara-traiguen-festival-folklore',
    titulo: 'Banda Escolar Representará a Traiguén en Festival Nacional de Folklore',
    resumen: 'La Banda Escolar del Liceo La Providencia fue seleccionada para representar a la provincia de Malleco en el Festival Nacional de Bandas Escolares a realizarse en Valparaíso.',
    contenido: `La tradicional Banda Escolar del Liceo Agrícola y Forestal Suizo La Providencia fue seleccionada este año para representar a la provincia de Malleco en el Festival Nacional de Bandas Escolares que se realizará en el Teatro Municipal de Valparaíso.

La banda, integrada por 48 estudiantes de todos los niveles del liceo, fue evaluada por un comité de la SEREMI de Educación que destacó su nivel musical, presentación y disciplina.

"Llevamos más de dos años de trabajo intensivo. Ensayamos tres veces por semana y los estudiantes han demostrado un compromiso extraordinario", señaló el director musical, Pablo Villanueva.

La banda interpretará piezas del folklore chileno y latinoamericano adaptadas para banda de marcha, además de una pieza clásica del repertorio europeo.`,
    categoria: 'cultural',
    imagen: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80&fit=crop',
    fecha: '2024-10-10',
    autor: 'Taller de Artes',
    destacada: false,
  },
  {
    id: 4,
    slug: 'nuevo-invernadero-tecnologico-predio-escolar',
    titulo: 'Inauguran Moderno Invernadero Tecnológico en el Predio Escolar',
    resumen: 'Con financiamiento del Mineduc y apoyo de la comunidad de Traiguén, el liceo inauguró un invernadero de última generación equipado con sistema de riego automatizado y control climático.',
    contenido: `El Liceo Agrícola y Forestal Suizo La Providencia inauguró su nuevo invernadero tecnológico, una infraestructura de 400 m² equipada con sistemas modernos de riego automatizado, control de temperatura y monitoreo de humedad.

La obra fue financiada con fondos del programa de Mejoramiento Educativo del Ministerio de Educación y contó con el apoyo de la I. Municipalidad de Traiguén, que aportó recursos para el equipamiento interior.

El invernadero permitirá a los estudiantes de la especialidad Técnico Agropecuario realizar prácticas con tecnología de punta, aprendiendo el manejo de cultivos bajo cubierta que son tendencia en la agricultura moderna.

"Este invernadero pone a nuestros alumnos a la vanguardia de la formación técnica agrícola en la región", afirmó el jefe de la Unidad Técnica Pedagógica, profesor Rodrigo Bustamante.`,
    categoria: 'institucional',
    imagen: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80&fit=crop',
    fecha: '2024-09-20',
    autor: 'Dirección',
    destacada: true,
  },
  {
    id: 5,
    slug: 'equipo-futbol-subcampeon-torneo-provincial',
    titulo: 'Equipo de Fútbol se Consagra Subcampeón del Torneo Provincial',
    resumen: 'El equipo de fútbol del liceo obtuvo el segundo lugar en el Torneo Provincial de Educación Media realizado en Angol, clasificando a la competencia regional.',
    contenido: `El seleccionado de fútbol del Liceo La Providencia obtuvo el segundo lugar en el XII Torneo Provincial de Fútbol de Enseñanza Media realizado en el Estadio Municipal de Angol, provincia de Malleco.

El equipo, dirigido por el profesor de Educación Física señor Carlos Nahuelcura, disputó cinco encuentros a lo largo del torneo con un destacado rendimiento colectivo.

En la final, el liceo enfrentó al Liceo Santa María de Traiguén en un emocionante partido que finalizó 2-1, consagrando a los rivales como campeones provinciales.

"Estamos muy orgullosos del rendimiento y la actitud de nuestros jugadores. Este subcampeonato nos llena de motivación para la próxima temporada", señaló el entrenador.

El equipo clasificó de todas formas a la instancia regional que se realizará en diciembre en Temuco.`,
    categoria: 'deportivo',
    imagen: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80&fit=crop',
    fecha: '2024-09-05',
    autor: 'Departamento de Deportes',
    destacada: false,
  },
  {
    id: 6,
    slug: 'proyecto-alternancia-red-futuro-tecnico',
    titulo: 'Liceo Lidera Proyecto de Alternancia en Red Futuro Técnico',
    resumen: 'El establecimiento fue seleccionado para liderar el proyecto de formación dual en la red regional de liceos técnicos, implementando el modelo de alternancia entre escuela y empresa.',
    contenido: `El Liceo Agrícola y Forestal Suizo La Providencia fue seleccionado por la Red Futuro Técnico del Ministerio de Educación para liderar la implementación del modelo de alternancia en la provincia de Malleco.

El proyecto contempla que los estudiantes de 3° y 4° medio de ambas especialidades técnicas alteren períodos semanales de formación en el liceo con estadías en empresas del sector silvoagropecuario de la región.

"La alternancia es la forma más efectiva de asegurar que nuestros egresados estén realmente preparados para el mundo laboral", explicó la directora, señora María Isabel Aravena.

El liceo trabaja con una red de 14 empresas asociadas entre Traiguén, Victoria y Collipulli, que recibirán a los estudiantes en pasantías de dos semanas durante el año.`,
    categoria: 'institucional',
    imagen: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&fit=crop',
    fecha: '2024-08-18',
    autor: 'Coordinación de Enlace Empresa',
    destacada: false,
  },
];
