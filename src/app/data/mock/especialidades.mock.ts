import { Especialidad } from '../../core/models';

export const ESPECIALIDADES_MOCK: Especialidad[] = [
  {
    id: 1,
    slug: 'tecnico-agropecuario',
    nombre: 'Técnico Agropecuario de Nivel Medio',
    nombreCorto: 'Técnico Agropecuario',
    descripcion: 'Forma profesionales capaces de planificar, ejecutar y supervisar las distintas labores de producción agrícola y ganadera con criterio técnico y sustentabilidad.',
    descripcionLarga: `La especialidad de Técnico Agropecuario de Nivel Medio forma a estudiantes con las competencias necesarias para desenvolverse con propiedad en el amplio campo de la producción agropecuaria chilena.

A lo largo de los dos años de especialización (3° y 4° medio), los alumnos adquieren conocimientos en manejo de suelos, producción vegetal, producción animal, mecanización agrícola, gestión de predios y sustentabilidad ambiental.

Nuestros estudiantes trabajan en el predio escolar de 40 hectáreas, donde realizan prácticas reales con cultivos anuales, huertos, ganadería bovina y ovina, además de maquinaria agrícola moderna.

El egresado está preparado para trabajar de forma autónoma o en equipos en empresas agrícolas, cooperativas, instituciones públicas como INDAP o SAG, o bien para iniciar su propio emprendimiento rural.`,
    imagen: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80&fit=crop',
    imagenHero: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80&fit=crop',
    icono: '🌾',
    color: '#4a7c2f',
    duracion: '2 años (3° y 4° Medio)',
    titulo: 'Técnico de Nivel Medio en Agropecuaria',
    salidas: [
      'Empresas agrícolas y frutícolas',
      'Cooperativas campesinas',
      'INDAP – Instituto de Desarrollo Agropecuario',
      'SAG – Servicio Agrícola y Ganadero',
      'Administración de predios propios',
      'Viveros y centros de acopio',
      'Consultoría y extensión rural',
    ],
    modulos: [
      { nombre: 'Manejo de Suelos y Agua', horas: 108 },
      { nombre: 'Producción Vegetal', horas: 144 },
      { nombre: 'Producción Animal', horas: 144 },
      { nombre: 'Mecanización Agrícola', horas: 108 },
      { nombre: 'Gestión del Predio Agrícola', horas: 72 },
      { nombre: 'Sustentabilidad y Medio Ambiente', horas: 72 },
      { nombre: 'Formación Práctica en Empresa', horas: 360 },
    ],
  },
  {
    id: 2,
    slug: 'tecnico-forestal',
    nombre: 'Técnico Forestal de Nivel Medio',
    nombreCorto: 'Técnico Forestal',
    descripcion: 'Forma técnicos capaces de ejecutar y supervisar faenas forestales, desde la producción en vivero hasta la cosecha, con énfasis en la silvicultura sustentable del sur de Chile.',
    descripcionLarga: `La especialidad de Técnico Forestal de Nivel Medio responde a la alta demanda del sector forestal chileno, uno de los más importantes del país, con especial relevancia en la región de La Araucanía y alrededores.

Los estudiantes se forman en todas las etapas del ciclo forestal: producción de plantas en vivero, establecimiento de plantaciones, labores silvícolas intermedias (poda, raleo), protección forestal y cosecha.

Trabajamos con un predio forestal propio donde los alumnos realizan prácticas reales en diferentes estadios de desarrollo de bosques comerciales y nativos. Además, contamos con convenios con las principales empresas forestales de la zona.

El técnico forestal formado en La Providencia está preparado para supervisar cuadrillas, operar maquinaria especializada, realizar inventarios forestales y participar activamente en la gestión sustentable del recurso bosque.`,
    imagen: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80&fit=crop',
    imagenHero: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1600&q=80&fit=crop',
    icono: '🌲',
    color: '#2d5016',
    duracion: '2 años (3° y 4° Medio)',
    titulo: 'Técnico de Nivel Medio en Silvicultura y Trabajo Forestal',
    salidas: [
      'Empresas forestales (Arauco, CMPC, Mininco)',
      'Supervisión de faenas de poda y raleo',
      'Viveros forestales',
      'Protección y combate de incendios forestales',
      'CONAF – Corporación Nacional Forestal',
      'Inventarios y cubicación forestal',
      'Emprendimiento silvícola propio',
    ],
    modulos: [
      { nombre: 'Viveros y Producción de Plantas', horas: 108 },
      { nombre: 'Establecimiento y Silvicultura', horas: 144 },
      { nombre: 'Protección Forestal', horas: 108 },
      { nombre: 'Cosecha y Transporte Forestal', horas: 108 },
      { nombre: 'Inventario y Cubicación', horas: 72 },
      { nombre: 'Gestión Forestal Sustentable', horas: 72 },
      { nombre: 'Formación Práctica en Empresa', horas: 360 },
    ],
  },
  {
    id: 3,
    slug: 'tecnico-enfermeria',
    nombre: 'Técnico en Enfermería de Nivel Medio',
    nombreCorto: 'Técnico en Enfermería',
    descripcion: 'Forma técnicos capaces de brindar atención de enfermería de nivel primario, con enfoque en salud familiar, comunitaria y promoción de estilos de vida saludables en contextos rurales.',
    descripcionLarga: `La especialidad de Técnico en Enfermería de Nivel Medio responde a la creciente necesidad de personal de salud capacitado en sectores rurales de la región de La Araucanía.

A lo largo de los dos años de especialización (3° y 4° medio), los estudiantes adquieren competencias en anatomía y fisiología, primeros auxilios, atención de enfermería a lo largo del ciclo vital, salud comunitaria, farmacología básica y bioseguridad.

Los alumnos realizan práctica clínica en el CESFAM de Traiguén, postas rurales y establecimientos de salud convenidos, complementando la formación teórica con experiencia real en atención de pacientes.

El egresado está preparado para desempeñarse en centros de salud familiar, postas rurales, hospitales, clínicas privadas y servicios de salud ocupacional, aportando al bienestar de las comunidades rurales de la zona.`,
    imagen: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80&fit=crop',
    imagenHero: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1600&q=80&fit=crop',
    icono: '⚕️',
    color: '#8a1a3d',
    duracion: '2 años (3° y 4° Medio)',
    titulo: 'Técnico de Nivel Medio en Enfermería',
    salidas: [
      'CESFAM y postas rurales',
      'Hospitales y clínicas privadas',
      'Servicios de urgencia y atención primaria',
      'Salud ocupacional en empresas',
      'Programas de salud comunitaria',
      'Hogares de adultos mayores',
      'Continuidad de estudios en enfermería universitaria',
    ],
    modulos: [
      { nombre: 'Anatomía, Fisiología y Bioseguridad', horas: 108 },
      { nombre: 'Atención de Enfermería al Adulto y Adulto Mayor', horas: 144 },
      { nombre: 'Atención de Enfermería Materno-Infantil', horas: 108 },
      { nombre: 'Primeros Auxilios y Urgencias', horas: 72 },
      { nombre: 'Salud Familiar y Comunitaria', horas: 108 },
      { nombre: 'Farmacología Básica', horas: 72 },
      { nombre: 'Formación Práctica en Centros de Salud', horas: 360 },
    ],
  },
];
