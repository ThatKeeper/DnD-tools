// Generado desde Clases.md (reglamento de Arkenadia). Edita el .md y vuelve a generar si cambian las clases.
export const CLASES = [
 {
  "id": "cazador",
  "nombre": "Cazador",
  "stats": [
   "des"
  ],
  "descripcion": "El cazador es el arquetipo de la agilidad, un personaje que prefiere la precisión y el manejo del entorno por encima de la fuerza bruta o el poder arcano. Sabe cuándo moverse y cuándo acercarse, usando la distancia para controlar el flujo de la batalla a su favor. No domina a través de los trucos sucios, si no que entiende el terreno como nadie. Entrena su percepción, desarrolla acrobacias y castiga al confiado: todo esto ejecutado con inmediatez abrumadora. Es el primero en llegar y el último en irse. No por ser quien resiste más, si no porque siempre se mantiene inalcanzable.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "El cazador ya es uno con sus habilidades con el arco, inclusive en los ámbitos defensivos.\nAl usar la defensa absoluta, utiliza Destreza en lugar de Fuerza como dado extra.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "5 Destreza",
    "habilidades": [
     {
      "nombre": "Paso Ágil",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Combate Distante",
    "requisitos": "10 Destreza",
    "habilidades": [
     {
      "nombre": "Combate Distante",
      "texto": "Retroceden con facilidad y ligereza.\nLas acciones de \"Alejar\" pueden utilizar la Acción Menor en lugar de la Acción Regular. Esto no se aplica para acercarse.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Destreza",
    "habilidades": [
     {
      "nombre": "Ojo Avisor",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Clavar",
    "requisitos": "20 Destreza",
    "habilidades": [
     {
      "nombre": "Clavar",
      "texto": "Un tiro que arrastra al enemigo atrás.\nRealiza un ataque de Destreza regular.\nPor cada metro lejos del enemigo, suma +1d5 hasta +1d20 como máximo.\nSi acierta, hace al objetivo retroceder 1 metro.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "25 Destreza",
    "habilidades": [
     {
      "nombre": "Dedos Raspados",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Tiro Certero",
    "requisitos": "30 Destreza",
    "habilidades": [
     {
      "nombre": "Tiro Certero",
      "texto": "Todos los ataques que involucren Destreza tendrán Daño Perforante.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "35 Destreza",
    "habilidades": [
     {
      "nombre": "Acrobacias",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Marca Del Cazador",
    "requisitos": "40 Destreza",
    "habilidades": [
     {
      "nombre": "Marca del Cazador",
      "texto": "Apunta los puntos débiles de sus oponentes.\nDurante 3 turnos, ignora bonos defensivos fijos, pero no dados extra.",
      "accion": "menor",
      "cd": 9
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "guerrero",
  "nombre": "Guerrero",
  "stats": [
   "fue"
  ],
  "descripcion": "El Guerrero pelea con lo que tiene: fuerza, técnica y costumbre de estar en primera línea. No necesita preparación especial ni condiciones favorables; mientras pueda moverse y empuñar un arma, sigue siendo una amenaza. Su estilo es frontal. Avanza, presiona y obliga al enemigo a responder. Cuando la diferencia de fuerza es clara, no hace falta velocidad ni magia: la presencia del Guerrero basta para limitar las opciones del rival.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Poder Marcial",
      "texto": "Toda acción que utilice Fuerza, añade un 1d5 adicional al resultado. Este dado no afecta ni modifica la estadística base de Fuerza.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "5 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Creciente I",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Iniciado Del Acero",
    "requisitos": "5 Fuerza",
    "habilidades": [
     {
      "nombre": "Sacar Provecho a tus Armas",
      "texto": "Tu maestría permite exprimir al máximo tus armas, provocando al rival uno de los siguientes efectos según el tipo:\nCortante: Sangrado — pierde 5% de vida por 2 turnos.\nContundente: Aturdimiento — 1d3 turnos sin poder atacar.\nNormal: Ruptura — Su próxima defensa contará con tan solo 1/2 de su constitución total.",
      "accion": "menor",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "10 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Creciente II",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Guerrero Imponente",
    "requisitos": "15 Fuerza",
    "habilidades": [
     {
      "nombre": "Presencia Aplastante",
      "texto": "Tu fuerza reduce la capacidad ofensiva de los enemigos frente a ti.\nToda criatura frente a ti y con menos Fuerza que tú, ve reducida su Fuerza en 1 punto por cada 2 puntos de diferencia, hasta un máximo de -10.\nEjemplo: Si tienes 25 Fuerza y el enemigo 5, su Fuerza se reduce en 10 y no en 20.\nEn caso de que la estadística de el rival quede por debajo de 5, entonces será el límite reducible",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Creciente III",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Veterano Del Acero",
    "requisitos": "25 Fuerza",
    "habilidades": [
     {
      "nombre": "Hierro Espejo",
      "texto": "Cada golpe certero se refleja sobre un segundo enemigo.\nRealiza un ataque, el cual a su vez atacará a un segundo enemigo en el mismo turno.\nEste segundo objetivo no puede esquivar, pero sí defenderse.\nSi impacta, recibe el 50% del daño infligido al objetivo principal.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "30 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Suprema",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   }
  ]
 },
 {
  "id": "hechicero",
  "nombre": "Hechicero",
  "stats": [
   "arc"
  ],
  "descripcion": "El Hechicero es un usuario de la magia que no depende de rituales complejos ni de preparación extensa. Su poder surge de una conexión directa con la anomalía, permitiéndole reaccionar rápido y aprovechar cada oportunidad que aparece durante el combate. A diferencia de otros lanzadores, el Hechicero basa su efectividad en la repetición constante de hechizos, la optimización de cargas y el aprovechamiento de fallos o descuidos del enemigo. Cuando el flujo mágico se inclina a su favor, es capaz de encadenar lanzamientos sin pausa y castigar duramente cualquier error rival.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Destello Arcano",
      "texto": "Cada tirada crítica relacionada con Arcano, añade 1d20 de daño adicional en ese turno.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "5 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Hechicero I",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Canalización Intuitiva",
    "requisitos": "10 Arcano",
    "habilidades": [
     {
      "nombre": "Canalización Intuitiva",
      "texto": "Al activar, un hechizo no consume carga. No funciona con magias de categoría Dragón y Maestra.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Hechicero II",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Chispas Extra",
    "requisitos": "20 Arcano",
    "habilidades": [
     {
      "nombre": "Dos Chispas",
      "texto": "Si tu Arcano es mayor que el del rival, puedes lanzar dos chispas por en el turno en el que se active la habilidad.",
      "accion": "menor",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "25 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Hechicero III",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Anulación Mágica",
    "requisitos": "30 Arcano",
    "habilidades": [
     {
      "nombre": "Anulación Mágica",
      "texto": "Si tu Arcano es mayor que el del rival, puedes reaccionar anulando su hechizo y haciendo que consuma su carga. No funciona con hechizos iguales o mayores a Maestro.",
      "accion": "defensiva",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "35 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Hechicero IV",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Umbral De La Anomalía",
    "requisitos": "40 Arcano",
    "habilidades": [
     {
      "nombre": "Umbral de la Anomalía",
      "texto": "Sobrecarga momentáneamente la anomalía en el cuerpo de el hechicero, utilizando +1/2 de la estadística de Arcano como un bono fijo en el próximo ataque de magia.",
      "accion": "menor",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "interprete",
  "nombre": "Interprete",
  "stats": [
   "car"
  ],
  "descripcion": "El Intérprete no combate desde la fuerza ni desde la magia pura, sino desde el ritmo. Su presencia mantiene al grupo en movimiento, recuperándose, ajustándose y respondiendo incluso cuando el combate se prolonga más de lo esperado. Cada acción que realiza tiene un efecto compartido: curaciones constantes, recuperación de recursos y mejoras temporales que mantienen al equipo funcionando. No busca destacar por daño directo, sino por asegurar que los demás puedan seguir peleando sin perder impulso.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Restaurador Natural",
      "texto": "Tras cada habilidad lanzada (Regular), todos los aliados se restauran 1d10 de salud.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "5 Carisma",
    "habilidades": [
     {
      "nombre": "Gran Interprete I",
      "texto": "+3 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Mazo",
    "requisitos": "10 Carisma",
    "habilidades": [
     {
      "nombre": "Mazo",
      "texto": "Causa daño psíquico mediante cuatro ataques individuales (Sin bonos) usando tu dado de Carisma, dando un bono a el interprete de 1d5 por cada impacto exitoso hasta un máximo de 1d20 por 3 turnos tras el ataque. CD: 12 turnos.\nEl ataque se defiende sin los bonos de Constitución (+).",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Carisma",
    "habilidades": [
     {
      "nombre": "Gran Interprete II",
      "texto": "+3 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Habilidad",
    "requisitos": "20 Carisma",
    "habilidades": [
     {
      "nombre": "Resonador",
      "texto": "Recarga una carga de hechizo de nivel Menor, Avanzada y Experta a todo el grupo.",
      "accion": "menor",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono",
    "requisitos": "25 Carisma",
    "habilidades": [
     {
      "nombre": "Gran Interprete III",
      "texto": "+3 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Habilidad",
    "requisitos": "30 Carisma",
    "habilidades": [
     {
      "nombre": "Metrónomo",
      "texto": "Lanza un 1d5. Cada unidad representa el 10% de tu estadística de Carisma. Por cada unidad que salga en el dado 1d5, el porcentaje de la estadística será utilizado como un bono fijo durante 2 turnos.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono",
    "requisitos": "35 Carisma",
    "habilidades": [
     {
      "nombre": "Gran Interprete IV",
      "texto": "+3 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Habilidad",
    "requisitos": "40 Carisma",
    "habilidades": [
     {
      "nombre": "Amplificar",
      "texto": "Al ser dañado, puede activarse la habilidad para así a cambio de recibir la totalidad de el daño, a cambio de que el mismo se vuelva en un bono fijo para el próximo turno de los aliados cercanos (Y de el propio Interprete).",
      "accion": "defensiva",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "centinela",
  "nombre": "Centinela",
  "stats": [
   "con"
  ],
  "descripcion": "El Centinela es el que se queda cuando los demás retroceden. No corre, no esquiva de más y no intenta ganar rápido: aguanta. Recibe golpes, se planta en el lugar correcto y obliga al enemigo a tratar con él. Su trabajo no es hacer daño, sino evitar que el daño llegue donde no debe. Se interpone, absorbe impactos y compra tiempo para que el resto del grupo haga lo suyo. Mientras siga en pie, el combate no está perdido.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Guardián Persistente",
      "texto": "Al llegar a 0 HP, el Centinela se mantiene en 1 HP durante 3 turnos, hasta caer, escapar o ser curado. Solo puede activarse una vez por quest.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "5 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Centinela I",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Postura De Centinela",
    "requisitos": "10 Constitución",
    "habilidades": [
     {
      "nombre": "Postura de Centinela",
      "texto": "Durante 3 turnos:\nTodo daño recibido se reduce en un 25%.",
      "accion": "menor",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Centinela II",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Contención",
    "requisitos": "20 Constitución",
    "habilidades": [
     {
      "nombre": "Contención",
      "texto": "Puedes recibir un ataque dirigido a un aliado, defendiéndolo a costa de exponerte al daño.",
      "accion": "defensiva",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "25 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Centinela III",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Protección De Objetivo",
    "requisitos": "30 Constitución",
    "habilidades": [
     {
      "nombre": "Protección de Objetivo",
      "texto": "Marca un objetivo:\nDurante 5 turnos, todo daño que él cause hacia ti o tus aliados se reduce en 25%.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "35 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Centinela IV",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Última Coraza",
    "requisitos": "40 Constitución",
    "habilidades": [
     {
      "nombre": "Última Coraza",
      "texto": "Puedes recibir un impacto mortal sin morir, quedando con 1 HP tras recibirlo.",
      "accion": "defensiva",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "errante",
  "nombre": "Errante",
  "stats": [
   "int"
  ],
  "descripcion": "El Errante es alguien que aprendió a pelear solo. No confía en la velocidad ni en la fuerza bruta, sino en saber cuándo moverse y cuándo quedarse quieto. Su sigilo no es instinto, es cabeza: observa, calcula rutas, memoriza guardias y espera el momento justo. A diferencia de un asesino, el Errante no depende de un único golpe. Puede aguantar un enfrentamiento corto, usar armas de guerra sin perder discreción y mantenerse firme cuando el plan se rompe. Pelea con calma, aprovechando errores ajenos y usando el entorno a su favor.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "El sigilo deja de ser reflejo y se vuelve cálculo. El Errante estudia recorridos, patrones y tiempos, moviéndose solo cuando la ventaja es clara.\nEl Errante obtiene siempre tiene ventaja en la acción \"Entrar en Sigilo\". Este bono puede no afectar si el errante está en desventaja o así decide el master.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "5 Inteligencia",
    "habilidades": [
     {
      "nombre": "Caminante Solitario",
      "texto": "+3 Inteligencia.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Observador De Rutas",
    "requisitos": "10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Sigilo Racional",
      "texto": "Pasivo.",
      "accion": "menor",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Acechador Armado",
      "texto": "+3 Inteligencia.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Táctico Errante",
    "requisitos": "20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Lectura del Terreno",
      "texto": "Al iniciar el combate, el Errante es capaz de sumar su bono de Inteligencia a la tirada de iniciativa.\nPasivo.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "25 Inteligencia",
    "habilidades": [
     {
      "nombre": "Rompeformaciones",
      "texto": "+3 Inteligencia.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Superviviente Táctico",
    "requisitos": "30 Inteligencia",
    "habilidades": [
     {
      "nombre": "Adaptación Marcial",
      "texto": "En caso de que el Errante lleve una armadura pesada, la misma perderá la desventaja pasiva de Entrar en Sigilo y Esquive.\nEsto no quita desventajas previamente puestas.\nPasivo.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "35 Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestro de la Aproximación",
      "texto": "+3 Inteligencia.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Errante Veterano",
    "requisitos": "40 Inteligencia",
    "habilidades": [
     {
      "nombre": "Dominio del Ritmo",
      "texto": "El Errante es capaz de realizar un ataque que no rompe sigilo y puede sumar +½ de su dado de Inteligencia a la tirada.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "borracho",
  "nombre": "Borracho",
  "stats": [
   "fue",
   "car"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Fortaleza Intoxicada",
      "texto": "El Borracho tiene 25% de probabilidad de resistir efectos de estado aplicados por oponentes (sin contar Reliquias).\nEsto se determina con sacar 4 al tirar un 1d4.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Fuerza | 5 Carisma",
    "habilidades": [
     {
      "nombre": "Golpe Erratico",
      "texto": "Obtienes +2 Fuerza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Acero Cantimplora",
    "requisitos": "10 Fuerza | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Acero Cantimplora",
      "texto": "Un trago de hidromiel para aliviar el dolor.\nTransforma un porcentaje de la stat de Carisma en regeneración.\nEl porcentaje curado se determina con 1d4.\n1 - 0%\n2 - 50%\n3 - 75%\n4 - 100%",
      "accion": "menor",
      "cd": 4
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Fuerza | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Golpe Erratico II",
      "texto": "Obtienes +2 Fuerza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Aura Embriagante",
    "requisitos": "15 Fuerza | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Aura Embriagante",
      "texto": "En un rango de 2 metros, embriaga a todos los enemigos con menor Fuerza que la suya durante 3 turnos.\nReduce las tiradas defensivas de los rivales.\nEl porcentaje reducido se determina con 1d4.\n1 - 10%\n2 - 15%\n3 - 20%\n4 - 25%",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Golpe Erratico III",
      "texto": "Obtienes +2 Fuerza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Tajo Coctelero",
    "requisitos": "20 Fuerza | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Tajo Coctelero",
      "texto": "Ataque conjunto de 1dFuerza + 1dCarisma.\nAl acertar, suma otro tipo de daño.\nEl tipo de daño se determina con 1d4.\n1 - Daño Gélido\n2 - Daño Carnífice\n3 - Daño Tóxico\n4 - Daño Ácido",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Fuerza | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Golpe Erratico IV",
      "texto": "Obtienes +2 Fuerza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Sobriedad Precoz",
    "requisitos": "25 Fuerza | 25 Carisma",
    "habilidades": [
     {
      "nombre": "Sobriedad Precoz",
      "texto": "Puedes despertar una enorme resaca en tus oponentes.\nEl Borracho tiene 25% de probabilidad de realizar Daño Psíquico, reemplazando el Daño Normal o el correspondiente a su arma.\nEsto se determina con sacar 4 al tirar un 1d4.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "yeniceri",
  "nombre": "Yeniçeri",
  "stats": [
   "fue",
   "int"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Sangre Persistente",
      "texto": "Todo ataque crítico que realice el Yeniçeri, provoca Sangrado en el objetivo.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Fuerza | 5 Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Yeniçeri I",
      "texto": "Obtienes +2 Fuerza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Altar De Sangre",
    "requisitos": "10 Fuerza | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Altar de Sangre",
      "texto": "Si impacta, empala al objetivo durante 3 turnos:\nEl objetivo queda incapacitado para atacar y pierde el 5% de la vida máxima, que es absorbido por el Yeniçeri. La perdida de vida porcentual no cuenta si el objetivo ya está en el estado de Sangrado.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Fuerza | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Yeniçeri II",
      "texto": "Obtienes +2 Fuerza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Desgarro En Cadena",
    "requisitos": "15 Fuerza | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Desgarro en Cadena",
      "texto": "Impacta hasta 2 objetivos simultáneamente:\nEl daño combina Fuerza + Inteligencia.\nSi impacta, los objetivos reciben daño de tipo Sangrado.",
      "accion": "regular",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Yeniçeri III",
      "texto": "Obtienes +2 Fuerza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Vigor Sangriento",
    "requisitos": "20 Fuerza | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Vigor Sangriento",
      "texto": "Por cada enemigo afectadi por Sangrando en el campo de batalla:\nGanas +5 en acciones ofensivas. Máximo de +15",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Fuerza | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Yeniçeri IV",
      "texto": "Obtienes +2 Fuerza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Marca De Sangre",
    "requisitos": "25 Fuerza | 25 Inteligencia",
    "habilidades": [
     {
      "nombre": "Marca de Sangre",
      "texto": "Marca hasta 5 objetivos y los atacas a la vez:\nSi son impactados por un ataque, reciben Sangrado y el daño del ataque adicionalmente.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "monje",
  "nombre": "Monje",
  "stats": [
   "fue",
   "con"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Reflejos del Maestro",
      "texto": "Cualquier esquive crítico a un ataque a distancia, devuelve el ataque a su lanzador con el mismo dado.\nLas habilidades (Pasivas, Activas y Defensivas), solo se activan al no tener ningún arma en mano.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Fuerza | 5 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Marcial I",
      "texto": "Obtienes +2 Fuerza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Palma Desarmante",
    "requisitos": "10 Fuerza | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Palma del Desarme",
      "texto": "Si tu ataque es mayor a defensa del rival:\nPuedes forzar al objetivo a soltar un objeto de su equipo. No incluye artefactos ni elementos bendecidos, tampoco piezas o la armadura completa.\nEl objetivo deberá gastar un turno para recogerlo y equiparlo.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Fuerza | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Marcial II",
      "texto": "Obtienes +2 Fuerza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Puño Suave",
    "requisitos": "15 Fuerza | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Puño Suave",
      "texto": "Golpeas puntos clave del rival sin causarle daño, cortando su corriente interna de anomalía por tres turnos.\nEl objetivo no puede realizar magia ni ataques relacionados, y sus invocaciones desaparecerán. El efecto dura tres turnos.",
      "accion": null,
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Marcial III",
      "texto": "Obtienes +2 Fuerza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Contraflujo",
    "requisitos": "20 Fuerza | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Contraflujo",
      "texto": "Puede eludir cualquier ataque (mientras no sea crítico o inesquivable), y responder con dos golpes de Fuerza.\nSi impactan, causan un aturdimiento decidido por 1d3.",
      "accion": "defensiva",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Fuerza | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Marcial IV",
      "texto": "Obtienes +2 Fuerza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Puños Serenos",
    "requisitos": "25 Fuerza | 25 Constitución",
    "habilidades": [
     {
      "nombre": "Puños Serenos",
      "texto": "Golpeas al objetivo cinco veces.\nPor cada golpe acertado, la Constitución del rival se reduce en 5 puntos por tres turnos.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "ronin",
  "nombre": "Ronin",
  "stats": [
   "fue",
   "des"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Destreza Letal",
      "texto": "El Ronin puede usar Destreza para ataques cuerpo a cuerpo, potenciando su precisión y velocidad.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Fuerza | 5 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Marcial I",
      "texto": "Obtienes +2 Fuerza y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Corte De Marca",
    "requisitos": "10 Fuerza | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Corte de Marca",
      "texto": "Si marcas un objetivo (máx. 1) y este falla un ataque contra ti:\nPuedes contraatacarlo inmediatamente con un ataque imposible de esquivar mediante magias o habilidades, pero puede defender con Constitución. Este ataque no cuenta para la acción Regular.\nCausa daño de tipo Sangrado, sin importar el tipo de arma.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Fuerza | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Marcial II",
      "texto": "Obtienes +2 Fuerza y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Sangrado Potenciado",
    "requisitos": "15 Fuerza | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Sangrado Potenciado",
      "texto": "Todo enemigo herido con Sangrado, al ser atacado por ti recibe +5 de daño adicional.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Marcial III",
      "texto": "Obtienes +2 Fuerza y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Cortes Múltiples",
    "requisitos": "20 Fuerza | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Cortes Múltiples",
      "texto": "Si el objetivo está afectado por Sangrado, puedes realizar múltiples cortes alrededor de su cuerpo.\nSi impacta, amplifica el efecto del sangrado 2 turnos más.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Fuerza | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Marcial IV",
      "texto": "Obtienes +2 Fuerza y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Grito Del Espíritu",
    "requisitos": "25 Fuerza | 25 Destreza",
    "habilidades": [
     {
      "nombre": "Grito del Espíritu",
      "texto": "Al gritar con toda tu fuerza de voluntad y espíritu, cada ataque cuerpo a cuerpo que realices, recibe un bono de +1d(Destreza) mientras sea cuerpo a cuerpo.\nSolo se activa si cuentas con menos del 50% de la vida máxima.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "arconte",
  "nombre": "Arconte",
  "stats": [
   "fue",
   "arc"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Maestro Arconte",
      "texto": "Puede usar armas que dependan de Fuerza como catalizadores mágicos, obteniendo los bonos para ambas estadísticas (Fuerza y Arcano).",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Fuerza | 5 Arcano",
    "habilidades": [
     {
      "nombre": "Fuerza y Arcano Crecientes I",
      "texto": "Obtienes +2 Fuerza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Ataque Espiral",
    "requisitos": "10 Fuerza | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Ataque Rápido",
      "texto": "Un rápido ataque físico potenciado por magia.\nRealiza 1dFuerza + (1d½ Arcano) y aplica cualquier hechizo elegido sobre el objetivo. El hechizo gasta Slot y Carga.",
      "accion": "regular",
      "cd": 4
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Fuerza | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Fuerza y Arcano Crecientes II",
      "texto": "Obtienes +2 Fuerza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Dominio Arcano",
    "requisitos": "15 Fuerza | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Fuerza Arcana",
      "texto": "Por cada 5 puntos de Arcano, el usuario gana +1 en tiradas de Fuerza.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Fuerza y Arcano Crecientes III",
      "texto": "Obtienes +2 Fuerza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Sello De Jabalinas",
    "requisitos": "20 Fuerza | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Sello de Jabalinas",
      "texto": "Marca hasta 5 objetivos simultáneamente.\nDurante 1 turno, los objetivos quedan inmovilizados y no pueden realizar acciones ofensivas.\nLuego, se es capaz de atacar a los objetivos marcados simultáneamente, combinando 1dFuerza + 1dArcano + Chispa. No se puede utilizar una chispa que afecte a varios individuos al mismo tiempo.",
      "accion": null,
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Fuerza | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Fuerza y Arcano Crecientes IV",
      "texto": "Obtienes +2 Fuerza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Maestría Marcial",
    "requisitos": "25 Fuerza | 25 Arcano",
    "habilidades": [
     {
      "nombre": "Ataques Encadenados",
      "texto": "Cada ataque acertado sobre el mismo objetivo, gana un 1d3 adicional hasta un máximo de 1d20. Se reinicia si se cambia de objetivo.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "barbaro",
  "nombre": "Bárbaro",
  "stats": [
   "fue",
   "fue"
  ],
  "descripcion": "Un Bárbaro pelea a base de fuerza bruta. No piensa demasiado el combate: avanza, recibe golpes y devuelve otros más fuertes. Mientras más daño le hacen, más rinde. No busca protegerse ni aguantar bonito. Su forma de pelear es directa, agresiva y sin rodeos. Si está sangrando, sigue. Si cae, intenta levantarse. No sirve para peleas largas ni tácticas finas. Sirve para romper líneas, presionar y obligar al enemigo a reaccionar.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Sangre Caliente",
      "texto": "Al recibir daño, cada 25% de HP perdido gana un d10 adicional en tiradas relacionadas con Fuerza.\nEste bono se pierde si el daño es sanado o regenerado.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "15 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Creciente I",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Grito De Guerra",
    "requisitos": "20 Fuerza",
    "habilidades": [
     {
      "nombre": "Grito de Guerra",
      "texto": "Un poderoso grito que desmoraliza a tus enemigos.\nSe lanza usando la estadística de Fuerza y se defiende con Inteligencia.\nSi afecta, durante 2 turnos todos los objetivos ven reducida su estadística de Constitución en -1/4.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "25 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Creciente II",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Sangre Caliente Mejorada",
    "requisitos": "30 Fuerza",
    "habilidades": [
     {
      "nombre": "Rabia Sangrante",
      "texto": "Al recibir daño, cada 25% de HP perdido gana un +6 adicional en tiradas relacionadas con Fuerza.\nEste bono se pierde si el daño es sanado o regenerado.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "35 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Creciente III",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Rabia Creciente",
    "requisitos": "40 Fuerza",
    "habilidades": [
     {
      "nombre": "Rabia Creciente",
      "texto": "Cuando llegas a 0 HP, puedes permanecer en pie un turno adicional.\nDurante este turno, el bárbaro puede ser sanado o revivido en caso de recuperar un 25% de la vida máxima.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "45 Fuerza",
    "habilidades": [
     {
      "nombre": "Fuerza Suprema",
      "texto": "Obtienes +3 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Berserk",
    "requisitos": "50 Fuerza",
    "habilidades": [
     {
      "nombre": "Berserk",
      "texto": "Entrar en un frenesí total de combate.\nTodo ataque físico gana la mitad de tu estadística de Fuerza como bono adicional (ej: 1d50 + 25). Este efecto dura un total de 5 turnos.",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "gladiador",
  "nombre": "Gladiador",
  "stats": [
   "con",
   "des"
  ],
  "descripcion": "El Gladiador es un combatiente de primera línea diseñado para absorber atención y castigo. No pelea para derribar rápido, sino para mantenerse en el centro del conflicto y obligar al enemigo a jugar bajo sus reglas. Cada golpe que conecta lo vuelve más difícil de atravesar. Su presencia en el campo de batalla no pasa desapercibida: controla distancias, fuerza enfrentamientos directos y crea espacios seguros para sus aliados. Cuando el combate se desordena, el Gladiador se convierte en el punto de referencia al que todo vuelve.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Defensa Gladiador",
      "texto": "Por cada ataque exitoso contra un enemigo, ganas 1d3 en defensa contra él, hasta un máximo de 1d15.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Constitución | 5 Inteligencia",
    "habilidades": [
     {
      "nombre": "Fortaleza Gladiador I",
      "texto": "Obtienes +2 Constitución y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Golpe De Tharros",
    "requisitos": "10 Constitución | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Golpe de Tharros",
      "texto": "Mientras tengas más Constitución que los enemigos, aleja a todos los enemigos cercanos a ti y a tus aliados, forzándolos a atacar a distancia en el siguiente turno. No les cuenta como acción de movimiento.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Constitución | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Fortaleza Gladiador II",
      "texto": "Obtienes +2 Constitución y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Punto De Reunión",
    "requisitos": "15 Constitución | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Punto de Reunión",
      "texto": "Mientras tengas más Constitución que los rivales, ellos deberán atacarte a ti únicamente durante los próximos 4 turnos.\nGanas 25% de resistencia al daño y +1d3 en ataque y defensa por cada enemigo afectado.",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Constitución, 15 Destreza",
    "habilidades": [
     {
      "nombre": "Fortaleza Gladiador III",
      "texto": "Obtienes +2 Constitución y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Guardia Del Guerrero",
    "requisitos": "20 Constitución | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Guardia del Guerrero",
      "texto": "No puedes atacar mientras esté activa, pero interceptas todos los ataques dirigidos a tus aliados con 50% de inmunidad durante 4 turnos.",
      "accion": "menor",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Constitución | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Fortaleza Gladiador IV",
      "texto": "Obtienes +2 Constitución y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Última Fila",
    "requisitos": "25 Constitución | 25 Destreza",
    "habilidades": [
     {
      "nombre": "Última Fila",
      "texto": "Rápidos ataques en área combinando 1dConstitución + 1dDestreza, capaces de impactar múltiples enemigos.\nLos enemigos afectados quedan incapacitados de utilizar Alejarse o Entrar en sigilo, durante 2 turnos.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "nomanda",
  "nombre": "Nómanda",
  "stats": [
   "con",
   "int"
  ],
  "descripcion": "El Nómada es un superviviente antes que un combatiente. Su fuerza no proviene del daño inmediato, sino de su capacidad para adaptarse a entornos hostiles y conflictos prolongados. Donde otros se agotan, él se ajusta, aprende y continúa. Su cuerpo responde al entorno como si fuera parte de él: el veneno deja de ser una amenaza, los elementos pierden efectividad y el desgaste constante se convierte en una ventaja. El Nómada entiende cuándo atacar y, más importante aún, cuándo resistir y recuperarse.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Adaptación Elemental",
      "texto": "Ganas 15% de resistencia contra ataques relacionados con Fuego, Agua, Tierra y Viento o derivados de efectos relacionados a estos.\nInmunidad a envenenamiento.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Constitución | 5 Inteligencia",
    "habilidades": [
     {
      "nombre": "Fortaleza Nómada I",
      "texto": "Obtienes +2 Constitución y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Cuerpo Adaptado",
    "requisitos": "10 Constitución | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Cuerpo Adaptado",
      "texto": "Cada turno que no realizas acciones ofensivas, recuperas 3 HP.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Constitución | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Fortaleza Nómada II",
      "texto": "Obtienes +2 Constitución y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Enjambre",
    "requisitos": "15 Constitución | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Enjambre",
      "texto": "Desata una nube que provoca un daño en área equivalente a tu Inteligencia por turno.\nLa duración aumenta 1 turno por cada 20 puntos de Constitución que tengas.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Constitución | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Fortaleza Nómada III",
      "texto": "Obtienes +2 Constitución y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Deseación",
    "requisitos": "20 Constitución | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Desecación",
      "texto": "Ataque combinado: 1dConstitución + 1dInteligencia.\nSi impacta, evita que el rival pueda atacar el siguiente turno y el daño total se transfiere para recuperar tu HP.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Constitución | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Fortaleza Nómada IV",
      "texto": "Obtienes +2 Constitución y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Coraza Del Mundo",
    "requisitos": "25 Constitución | 25 Inteligencia",
    "habilidades": [
     {
      "nombre": "Coraza del Mundo",
      "texto": "Sacrifica ¼ de tu HP para crear una capa protectora, la cual dura 5 turnos:\nReduce daño entrante un 25% e inmunidad a efectos de estado mientras dure, su durabilidad es equivalente a la vida utilizada.\nPurga efectos negativos al activarse.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "vigia-arcano",
  "nombre": "Vigía Arcano",
  "stats": [
   "con",
   "arc"
  ],
  "descripcion": "El Vigía Arcano no es un mago de retaguardia ni un tanque tradicional. Es el que se planta frente a lo imposible y deja que la magia lo golpee primero. Su cuerpo y su energía arcana funcionan como una sola cosa: cuando una falla, la otra responde. A diferencia de otros usuarios de lo arcano, el Vigía no busca dominar la magia, sino resistirla. Canaliza el daño mágico, lo absorbe, lo filtra y lo convierte en supervivencia. Mientras más intensa es la presión, más difícil se vuelve derribarlo.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Defensa Arcana",
      "texto": "Ante cualquier daño mágico, ganas 1d20 adicional de defensa.\nNo acumulable",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Constitución | 5 Arcano",
    "habilidades": [
     {
      "nombre": "Fortaleza Vigía I",
      "texto": "Obtienes +2 Constitución y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Armadura De Mana",
    "requisitos": "10 Constitución | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Armadura de Mana",
      "texto": "La mitad de tus puntos arcanos funcionan como sobrearmadura no regenerable desde el inicio del combate.",
      "accion": null,
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Constitución | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Fortaleza Vigía II",
      "texto": "Obtienes +2 Constitución y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Fortificación Vital",
    "requisitos": "15 Constitución | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Fortificación Vital",
      "texto": "Puedes aumentar un 50% tu HP hasta final de combate, pero tu Arcano se ve reducido en un 50%.",
      "accion": "regular",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Constitución | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Fortaleza Vigía III",
      "texto": "Obtienes +2 Constitución y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Drenaje",
    "requisitos": "20 Constitución | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Drenaje",
      "texto": "Toma 1d15 de la Constitución de hasta 5 objetivos y añádelo a tu HP:\nSolo puede hacerse una vez por contrincante.\nLa reducción de Constitución del rival dura 3 turnos.\nPuede superar tu límite máximo de HP.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Constitución | 20 Arcano",
    "habilidades": [],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Tormenta Aegis",
    "requisitos": "25 Constitución | 25 Arcano",
    "habilidades": [
     {
      "nombre": "Tormenta Aegis",
      "texto": "Permite lanzar un ataque de Arcano + Constitución, donde todo el daño resultante, se transfiere a tu HP:\nNo puede superar tu límite máximo de HP.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "paladin",
  "nombre": "Paladín",
  "stats": [
   "con",
   "car"
  ],
  "descripcion": "El Paladín es el que se pone delante cuando el resto no puede. No porque sea el más fuerte, sino porque sabe que si cae él, caen todos. Su presencia mantiene al escuadrón unido incluso bajo presión constante. No pelea solo con el cuerpo, pelea con convicción. Cada golpe que recibe refuerza a sus aliados, cada herida reafirma su decisión de seguir en pie. El Paladín no ignora el dolor: lo usa como ancla para sostener al grupo.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Inspiración de Batalla",
      "texto": "Por cada 25% de daño recibido por el Paladín, todo el escuadrón gana un 1d10 adicional en todos sus ataques.\nAcumulación máxima de 1d20",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Constitución | 5 Carisma",
    "habilidades": [
     {
      "nombre": "Fortaleza Paladín I",
      "texto": "Obtienes +2 Constitución y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Escudo Juramentado",
    "requisitos": "10 Constitución | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Escudo Juramentado",
      "texto": "Redirige daño dirigido a un aliado hacia ti:\nPuedes protegerlo por completo o recibir el daño reducido en un 25%.",
      "accion": "defensiva",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Constitución | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Fortaleza Paladín II",
      "texto": "Obtienes +2 Constitución y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Renovación",
    "requisitos": "15 Constitución | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Renovación",
      "texto": "Crea un aura que protege a aliados y a ti mismo:\n50% de la Constitución total del Paladín como sobrearmadura no regenerable.\nInmunidad a efectos mentales, siempre que no provengan de artefactos o poderes divinos.\nPurgado de cualquier efecto de estado.\nEl CD se activa desde el momento en el cual la sobrearmadura se destruya.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Constitución | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Fortaleza Paladín III",
      "texto": "Obtienes +2 Constitución y +2 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Castigo Sagrado",
    "requisitos": "20 Constitución | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Castigo Sagrado",
      "texto": "Elige un elemento de magia aprendido previamente y que hayas decidido antes de iniciar el combate:\nAtaque combinado: 1dConstitución + 1dCarisma\nEmite daño de tipo Sagrado.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Constitución | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Fortaleza Paladín IV",
      "texto": "Obtienes +2 Constitución y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Cuerpo Consagrado",
    "requisitos": "25 Constitución | 25 Carisma",
    "habilidades": [
     {
      "nombre": "Cuerpo Consagrado",
      "texto": "Inmunidad total a daño mental y reducción de Constitución, siempre que no provenga de reliquias o poderes divinos.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "vanguardia",
  "nombre": "Vanguardía",
  "stats": [
   "con",
   "fue"
  ],
  "descripcion": "La Vanguardia es el primero en entrar y el último en aflojar. No espera que el enemigo llegue: avanza, empuja y rompe el frente a base de fuerza y aguante. A diferencia del Centinela o el Baluarte, la Vanguardia no se limita a resistir. Usa su cuerpo como arma, sujetando, golpeando y obligando al enemigo a reaccionar. Donde aparece, el combate se vuelve físico y directo. No pelea con técnica fina ni con velocidad. Pelea con peso, presión y presencia. Cuando la Vanguardia se planta, moverla cuesta caro, y quedarse delante, todavía más.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Fuerza y Resistencia Incrementada",
      "texto": "Ganas un 1d5 adicional en todas las tiradas relacionadas con Fuerza y Constitución.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Fuerza | 5 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Vanguardia I",
      "texto": "Obtienes +1 Fuerza y +2 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Desprendimiento",
    "requisitos": "10 Fuerza | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Desprendimiento",
      "texto": "Ataque combinando Fuerza + Constitución:",
      "accion": "regular",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Fuerza | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Vanguardia II",
      "texto": "Obtienes +1 Fuerza y +2 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Petrificar",
    "requisitos": "15 Fuerza | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Petrificar",
      "texto": "Si tu Fuerza es mayor a la del objetivo, puedes sujetarlo durante 1 turno:\nEl objetivo no podrá atacar ni defenderse.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Fuerza | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Vanguardia III",
      "texto": "Obtienes +1 Fuerza y +2 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Escudo Aturdidor",
    "requisitos": "20 Fuerza | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Mientras tengas un escudo pesado",
      "texto": "Puede usarse para atacar como si fuera un arma.\nSi impacta, provoca aturdimiento durante 1 turno.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Fuerza | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Vanguardia IV",
      "texto": "Obtienes +1 Fuerza y +2 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Titán Anclado",
    "requisitos": "25 Fuerza | 25 Constitución",
    "habilidades": [
     {
      "nombre": "Titán Anclado",
      "texto": "Durante 4 turnos:\nTodo daño entrante se reduce a la mitad.\nLa Fuerza se ve beneficiada por la Constitución con un +50% de la stat.",
      "accion": "menor",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "baluarte",
  "nombre": "Baluarte",
  "stats": [
   "con",
   "con"
  ],
  "descripcion": "El Baluarte es lo que queda cuando ya no alcanza con resistir: es aguantar sin moverse. No esquiva, no retrocede y no negocia el espacio. Se planta y obliga al enemigo a romperse contra él. A diferencia de otras clases defensivas, el Baluarte no protege reaccionando, sino imponiéndose. Su cuerpo es un obstáculo real: más vida, más peso y más presencia. Cada golpe recibido es uno menos que alcanza al grupo.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Fortaleza Mejorada",
      "texto": "Todos los puntos de Constitución ahora equivalen a 6 HP en lugar de 5.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "15 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Baluarte I",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Rugido",
    "requisitos": "20 Constitución",
    "habilidades": [
     {
      "nombre": "Rugido",
      "texto": "Lanza un grito usando la Constitución, utilizando bonos.\nSi impacta, durante 3 turnos, todos los afectados reducen su Fuerza un 25%.\nÁrea de hasta 1 Metro.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "25 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Baluarte II",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Impacto Sísmico",
    "requisitos": "30 Constitución",
    "habilidades": [
     {
      "nombre": "Impacto Sísmico",
      "texto": "Golpea el suelo usando tu escudo y Constitución, aplacando a un solo enemigo contra el suelo:\nEl afectado no podrán atacar durante los siguientes 2 turnos.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "35 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Baluarte III",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Piel De Hierro",
    "requisitos": "40 Constitución",
    "habilidades": [
     {
      "nombre": "Piel de Hierro",
      "texto": "El bonus que otorga tu equipo a Constitución se convierte en puntos de HP adicionales (no regenerables), funcionando como sobrearmadura.\nAl acabarse la Sobrearmadura, comenzará el CD.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "45 Constitución",
    "habilidades": [
     {
      "nombre": "Fortaleza Baluarte IV",
      "texto": "Obtienes +3 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Cuerpo De Acero",
    "requisitos": "50 Constitución",
    "habilidades": [
     {
      "nombre": "Inmunidad Física",
      "texto": "Ganas inmunidad a efectos de estado físicos (no incluye efectos mentales, artefactos ni bendiciones).",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "domador",
  "nombre": "Domador",
  "stats": [
   "int",
   "con"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Vínculo Vital",
      "texto": "Todas las criaturas del Domador obtienen un HP adicional equivalente al 15% del HP total del Domador.\nAl momento de domesticar a una criatura con el cebo, se podrá utilizar la acción menor y regular para así dar hasta un máximo de 2 cebos por turno. La tirada será la misma.",
      "accion": "menor",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "Requisitos: 10 Inteligencia | 5 Constitución",
    "habilidades": [
     {
      "nombre": "Disciplina Bestial I",
      "texto": "+2 Inteligencia\n+1 Constitución",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Orden Garra",
    "requisitos": "Requisitos: 10 Inteligencia | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Orden Garra",
      "texto": "Durante 3 turnos, todas tus criaturas ganan +1d10 al daño.\nSi TODAS atacan al mismo objetivo:\n▸ Obtienen +1d5 adicional al daño en el turno siguiente.\nEl efecto se mantiene hasta que finalizan los 3 turnos.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "Requisitos: 15 Inteligencia | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Disciplina Bestial II",
      "texto": "+2 Inteligencia\n+1 Constitución",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Orden De Manada",
    "requisitos": "Requisitos: 15 Inteligencia | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Orden de Manada",
      "texto": "Si te mantienes por encima del 50% de HP, durante 3 turnos:\n▸ Tus criaturas reciben un 25% menos de daño.\nSi una criatura muere bajo este efecto:\n▸ No muere definitivamente, pero queda inhabilitada hasta el final del combate. Si el dueño muere, entonces la criatura si morirá.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "Requisitos: 20 Inteligencia | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Disciplina Bestial III",
      "texto": "+2 Inteligencia\n+1 Constitución",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Venari",
    "requisitos": "Requisitos: 20 Inteligencia | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Venari",
      "texto": "Marcas un único objetivo durante 3 turnos.\nContra ese objetivo:\n▸ Tus criaturas ganan +1d15 de daño.\n▸ El daño total por parte del Marcado, es un 25% menor.\nAtacar a otro objetivo rompe la marca y la concentración.",
      "accion": "menor",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "Requisitos: 25 Inteligencia | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Disciplina Bestial IV",
      "texto": "+2 Inteligencia\n+1 Constitución",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Domo",
    "requisitos": "Requisitos: 25 Inteligencia | 25 Constitución",
    "habilidades": [
     {
      "nombre": "Domo",
      "texto": "Lanzas tu dado de Inteligencia.\nDurante 3 turnos, el resultado potencia el ataque y la defensa de TODAS tus criaturas como un +[Resultado].",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "corsario",
  "nombre": "Corsario",
  "stats": [
   "int",
   "car"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Marea de Ventaja",
      "texto": "Por cada efecto de estado que apliques sobre un rival, ganas +1d5 adicional en ataque y defensa.\nEste bono se acumula mientras los efectos sigan activos. Máximo de 1d20.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "Requisitos: 10 Inteligencia | 5 Carisma",
    "habilidades": [
     {
      "nombre": "Astucia del Corsario I",
      "texto": "+2 Inteligencia\n+1 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Sabotaje Tempestuoso",
    "requisitos": "Requisitos: 10 Inteligencia | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Sabotaje Tempestuoso",
      "texto": "Lanzas Carisma contra la Constitución del objetivo. Sin modificadores por ambas partes.\nSi impacta, el enemigo queda distraído y el siguiente ataque realizado contra el mismo contará como un Ataque de Sacrificio.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "Requisitos: 15 Inteligencia | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Astucia del Corsario II",
      "texto": "+2 Inteligencia\n+1 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Marejada",
    "requisitos": "Requisitos: 15 Inteligencia | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Marejada",
      "texto": "Te conviertes en el centro de atención enemigo durante 4 turnos.\nMientras tengas más Carisma que los enemigos:\n▸ No pueden concentrarse en tus aliados.\n▸ Pierden -1d10 en sus ataques.",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "Requisitos: 20 Inteligencia | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Astucia del Corsario III",
      "texto": "+2 Inteligencia\n+1 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Saqueo",
    "requisitos": "Requisitos: 25 Inteligencia | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Saqueo",
      "texto": "Atas a un enemigo usando Carisma + Inteligencia.\nSi queda atrapado:\n▸ Robas todos sus bonos activos durante 3 turnos.\n▸ No afecta a bendiciones ni efectos de reliquias.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "Requisitos: 25 Inteligencia | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Astucia del Corsario IV",
      "texto": "+2 Inteligencia\n+1 Carisma",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Tentáculos Del Corsario",
    "requisitos": "Requisitos: 25 Inteligencia | 25 Carisma",
    "habilidades": [
     {
      "nombre": "Tentáculos del Corsario",
      "texto": "Durante 4 turnos, eres capaz de forzar a la anomalía para que hasta 4 tentáculos surjan.\nTodo enemigo afectado por ti, no puede huir.\nTodo aliado que ataque a un enemigo bajo tu agarre, gana:\n▸ +1d15 en su tirada.\n▸ 25% de reducción de daño recibido de ese objetivo.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "ladron",
  "nombre": "Ladrón",
  "stats": [
   "int",
   "des"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Sigilo Recurrente",
      "texto": "Cada 5 entradas en sigilo, la siguiente entrada en sigilo se activa automáticamente sin gastar acción.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "Requisitos: 10 Inteligencia | 5 Destreza",
    "habilidades": [
     {
      "nombre": "Astucia Escurridiza I",
      "texto": "+2 Inteligencia\n+1 Destreza",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Señuelo",
    "requisitos": "Requisitos: 10 Inteligencia | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Señuelo",
      "texto": "Al salir del Sigilo, el siguiente ataque dirigido hacia ti (melle o a distancia), es evitado automáticamente.\nNo afecta ataques de área.",
      "accion": "defensiva",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "Requisitos: 15 Inteligencia | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Astucia Escurridiza II",
      "texto": "+2 Inteligencia\n+1 Destreza",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Paso Sombrío",
    "requisitos": "Requisitos: 15 Inteligencia | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Paso Sombrío",
      "texto": "Si tu Destreza es mayor que la del rival, entras en un Sigilo Total por 3 turnos. Durante estos turnos, atacar no te quitará el Sigilo.\nMientras dure:\n▸ Puedes escapar del combate libremente.\n▸ Atacar con ventaja de +1d10.\nSi decides atacar:\n▸ El enemigo solo necesita un 50% de acierto en su tirada de Detectar Sigilo para detectarte.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "Requisitos: 20 Inteligencia | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Astucia Escurridiza III",
      "texto": "+2 Inteligencia\n+1 Destreza",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Sabotaje",
    "requisitos": "Requisitos: 20 Inteligencia | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Sabotaje",
      "texto": "Lanzas Inteligencia + Destreza.\nSi impacta, intercambias posición con cualquier criatura, aliado, enemigo o invocación.\nEl objetivo intercambiado recibe el ataque en tu lugar. En caso de que no haya alguien con quien intercambiar, la habilidad no tendrá efecto.\nNo funciona con ataques en área o el mismo atacante.",
      "accion": "defensiva",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "Requisitos: 25 Inteligencia | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Astucia Escurridiza IV",
      "texto": "+2 Inteligencia\n+1 Destreza",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Desarme",
    "requisitos": "Requisitos: 25 Inteligencia | 25 Destreza",
    "habilidades": [
     {
      "nombre": "Desarme",
      "texto": "Lanzas tu dado de Destreza contra la Constitución del objetivo. Se defiende y ataca sin modificadores.\nSi aciertas, robas cualquier objeto que tenga equipado (salvo Armaduras Completas o Reliquias).\nPuedes usarlo inmediatamente o almacenarlo si tienes espacio.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "ilusionista",
  "nombre": "Ilusionista",
  "stats": [
   "int",
   "arc"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Distorsión Visual",
      "texto": "Cualquier ataque a distancia realizado contra ti, sufre un -1d10 al resultado final.\nEres difícil de fijar con la mirada, provocando que las tiradas de Detectar Sigilo en tu contra tengan -1d10 a su resultado final.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "Requisitos: 10 Inteligencia | 5 Arcano",
    "habilidades": [
     {
      "nombre": "Dominio Ilusorio I",
      "texto": "Obtienes +2 Inteligencia y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Ilusión Desgarrada",
    "requisitos": "Requisitos: 10 Inteligencia | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Ilusión Desgarrada",
      "texto": "Creas una ilusión activa de ti mismo que dura hasta tu próximo turno.\nLa ilusión anula por completo el siguiente ataque que te impacte, salvo que sea en área.",
      "accion": "menor",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "Requisitos: 15 Inteligencia | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Dominio Ilusorio II",
      "texto": "Obtienes +2 Inteligencia y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Estasis",
    "requisitos": "Requisitos: 15 Inteligencia | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Estasis",
      "texto": "Si tu Inteligencia es mayor que la del objetivo, eres capaz de marcar a un enemigo por tres turnos.\nCada ataque hacia el enemigo marcado, será de tipo Psíquico.\nTras los tres turnos, la marca desaparecerá.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "Requisitos: 20 Inteligencia | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Dominio Ilusorio III",
      "texto": "Obtienes +2 Inteligencia y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Agitación",
    "requisitos": "Requisitos: 20 Inteligencia | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Agitación",
      "texto": "Durante 2 turnos alteras la percepción de todos los enemigos con menor Inteligencia que tú.\nEstos enemigos deben tirar dos dados en cada acción realizada, y quedarse siempre con el resultado menor.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "Requisitos: 25 Inteligencia | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Dominio Ilusorio IV",
      "texto": "Obtienes +2 Inteligencia y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Cataclismo Mental",
    "requisitos": "Requisitos: 25 Inteligencia | 25 Arcano",
    "habilidades": [
     {
      "nombre": "Cataclismo Mental",
      "texto": "Detonas todas las ilusiones y marcas activas en el campo.\nInflige 1d20 de daño Arcano a los enemigos afectados.\nLos paraliza por un(1) turno, provocando que no puedan atacar en su siguiente turno.\nSi al menos 2 enemigos son afectados:\n▸ Recuperas 1 carga Arcana de entre las siguientes categorías: Menor, Avanzado y Experto.\nAcción Mayor | CD 12 turnos.",
      "accion": null,
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "ejecutor",
  "nombre": "Ejecutor",
  "stats": [
   "int",
   "fue"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Sentencia Latente",
      "texto": "Por cada turno que mantengas a un enemigo marcado sin atacarlo, obtienes +1d5 de daño adicional contra ese objetivo.\nA la vez, tu umbral crítico contra ese objetivo se reduce en un -5%.\nEste efecto se acumula hasta un máximo de +1d15 de daño y -15% al crítico.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "Requisitos: 10 Inteligencia | 5 Fuerza",
    "habilidades": [
     {
      "nombre": "Análisis Letal I",
      "texto": "Obtienes +2 Inteligencia y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Acorte Anatómico",
    "requisitos": "Requisitos: 10 Inteligencia | 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Acorte Anatómico",
      "texto": "Ataque dirigido usando Fuerza.\nSi tu Inteligencia es mayor que la del objetivo:\n▸ Ignora un 25% de su Defensa total.\n▸ Aplica daño de tipo Debilitante a su Constitución y Sangrado durante 2 turnos.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "Requisitos: 15 Inteligencia | 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Análisis Letal II",
      "texto": "Obtienes +2 Inteligencia y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Danza De Hojas",
    "requisitos": "Requisitos: 15 Inteligencia | 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Danza de Hojas",
      "texto": "Realizas un ataque en área CaC.\nPor cada enemigo impactado, obtienes +1d3 en tu siguiente ataque.\nAcción Mayor | CD 6 turnos.",
      "accion": null,
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "Requisitos: 20 Inteligencia | 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Análisis Letal III",
      "texto": "Obtienes +2 Inteligencia y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Marca De Ejecución",
    "requisitos": "Requisitos: 20 Inteligencia | 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Marca de Ejecución",
      "texto": "Analizas y marcas a un enemigo durante 3 turnos (No puede ser el mismo que el marcado por la Pasiva).\nContra ese objetivo:\n▸ Tus ataques ganan +1d10 de daño.\n▸ Tu umbral crítico se reduce hasta volver el 3/4 en un 1/2.",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "Requisitos: 25 Inteligencia | 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Análisis Letal IV",
      "texto": "Obtienes +2 Inteligencia y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Tormenta Ukko",
    "requisitos": "Requisitos: 25 Inteligencia | 25 Fuerza",
    "habilidades": [
     {
      "nombre": "Tormenta Ukko",
      "texto": "Generas una lluvia de dagas que afecta a todos los enemigos a dos metros a la redonda.\nEl daño se calcula usando Inteligencia + Fuerza.\nLos enemigos afectados sufren Sangrado durante 2 turnos.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "asesino",
  "nombre": "Asesino",
  "stats": [
   "int",
   "int"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Precisión Letal",
      "texto": "Los ataques realizados con Inteligencia reducen su umbral crítico de 3/4 a 3/5.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "Requisitos: 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Mente Afilada I",
      "texto": "Obtienes +3 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Daga Relámpago",
    "requisitos": "Requisitos: 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Daga Relámpago",
      "texto": "Realizas dos ataques consecutivos con tu arma.\nSi el primer es crítico, el siguiente inflige +1d10 de daño adicional.\nSi ambos impactan, el objetivo queda paralizado por 1 turno, causando que no pueda atacar.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "Requisitos: 25 Inteligencia",
    "habilidades": [
     {
      "nombre": "Mente Afilada II",
      "texto": "Obtienes +3 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Paso De Humo",
    "requisitos": "Requisitos: 30 Inteligencia",
    "habilidades": [
     {
      "nombre": "Paso de Humo",
      "texto": "Tras atacar, entras en sigilo de forma automática.\nEste efecto solo se activa si tu estadística Inteligencia es mayor a la del rival.",
      "accion": "menor",
      "cd": 5
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "Requisitos: 35 Inteligencia",
    "habilidades": [
     {
      "nombre": "Mente Afilada III",
      "texto": "Obtienes +3 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Desangrar",
    "requisitos": "Requisitos: 40 Inteligencia",
    "habilidades": [
     {
      "nombre": "Desangrar",
      "texto": "Ataque dirigido a puntos vitales usando Inteligencia + Inteligencia.\nCausa daño de tipo Sangrado.\nSi es crítico, el sangrado dura 4 turnos.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "Requisitos: 45 Inteligencia",
    "habilidades": [
     {
      "nombre": "Mente Afilada IV",
      "texto": "Obtienes +3 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Tormenta De Ejecución",
    "requisitos": "Requisitos: 50 Inteligencia",
    "habilidades": [
     {
      "nombre": "Tormenta de Ejecución",
      "texto": "Requiere estar en sigilo previamente.\nRealizas tres ataques independientes, cada uno debe ser defendido por el rival.\nSi el objetivo estaba sangrando, el daño aumenta a +1d20 en cada ataque.\nAcción Mayor | CD 12 turnos.",
      "accion": null,
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "sagitario",
  "nombre": "Sagitario",
  "stats": [
   "des",
   "fue"
  ],
  "descripcion": "Entre los cazadores, aquellos que se dedican en su totalidad a la maestría de los proyectiles pesados son considerados Sagitarios. Un Sagitario es un arquero de guerra, combinando la disciplina marcial con la distancia para eliminar objetivos problemáticos antes que estos puedan acercarse.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "Gana +1d3 de ataque contra un objetivo por cada metro lejos del mismo, hasta un máximo de +1d15.\nLas habilidades de clase dependen de un arma a dos manos para usarse.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Destreza | 5 Fuerza",
    "habilidades": [
     {
      "nombre": "Tensión Marcial I",
      "texto": "Obtienes +2 Destreza y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Corte De Centauro",
    "requisitos": "10 Destreza | 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Corte de Centauro",
      "texto": "Ataca con Destreza en rango CaC, contando los bonos de las armas.\nAplica Daño Contundente.\nDe acertar, empuja al objetivo 2 metros.",
      "accion": "regular",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Destreza | 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Tensión Marcial II",
      "texto": "Obtienes +2 Destreza y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Tensión Maestra",
    "requisitos": "15 Destreza | 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Tensión Maestra",
      "texto": "Marca un objetivo durante 3 turnos.\nContra el objetivo, gana +2 en sus tiradas de Destreza por cada 10 puntos de Fuerza.",
      "accion": "menor",
      "cd": 5
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Destreza | 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Tensión Marcial III",
      "texto": "Obtienes +2 Destreza y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Ojo De Cíclope",
    "requisitos": "20 Destreza | 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Ojo de Cíclope",
      "texto": "Mientras su Fuerza sea superior a la Constitución del oponente.\nIgnora sobrearmaduras y reducciones de daño. [No aplica con efectos de Reliquia]",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Destreza | 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Tensión Marcial IV",
      "texto": "Obtienes +2 Destreza y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Diente De Titán",
    "requisitos": "25 Destreza | 25 Fuerza",
    "habilidades": [
     {
      "nombre": "Diente de Titán",
      "texto": "Lanza 3 ataques consecutivos de 1dDestreza + 1dFuerza.\nCada ataque tiene 1/2 de probabilidad de realizar crítico.\nEstos se pueden dirigir a un solo oponente, o repartir entre varios.",
      "accion": "regular",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "artifice",
  "nombre": "Artífice",
  "stats": [
   "des",
   "arc"
  ],
  "descripcion": "El Artífice no usa tecnología incomprensible, si no quien maneja la magia de forma precisa y condensada a través del arte de imbuir objetos con la Anomalía. Explotan el máximo potencial de sus armas, apoyan a sus aliados con rapidez, trazan runas con precisión y son capaces de manejar constructos antiguos con precisión abrumadora.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Marca Rúnica",
      "texto": "Por cada golpe crítico realizado, reduce en -1 el CD de las habilidades de clase. Solo funciona con la clase de Artífice.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Destreza | 5 Arcano",
    "habilidades": [
     {
      "nombre": "Infusión I",
      "texto": "Obtienes +2 Destreza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Imbuir",
    "requisitos": "10 Destreza | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Imbuir",
      "texto": "Imbuye un arma suya o de un aliado con un hechizo.\nEl próximo ataque realizado con el arma suma el respectivo dado y los efectos de la magia usada.\nConsume carga y no es acumulable.",
      "accion": "menor",
      "cd": 5
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Destreza | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Infusión II",
      "texto": "Obtienes +2 Destreza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Reforzar",
    "requisitos": "15 Destreza | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Reforzar",
      "texto": "Durante 2 turnos, duplica los bonos otorgados por un item suyo o de un aliado. [No Reliquias]\nSolo afecta bonos fijos y dados extra.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Destreza | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Infusión III",
      "texto": "Obtienes +2 Destreza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Cañón Anómalo",
    "requisitos": "20 Destreza | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Cañón Anómalo",
      "texto": "Una descarga teledirigida de 1dDestreza+1dArcano.\nNo puede bloquearse ni esquivarse automáticamente.\nInflige Daño Anómalo.\nSolo puede usarse a 2 metros o más del objetivo.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Destreza | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Infusión IV",
      "texto": "Obtienes +2 Destreza y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Opus Magnum",
    "requisitos": "25 Destreza | 25 Arcano",
    "habilidades": [
     {
      "nombre": "Opus Magnum",
      "texto": "Levanta un Autómata a cambio de no poder usar el dado de Arcano mientras este siga en pie.",
      "accion": "regular",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "pastor",
  "nombre": "Pastor",
  "stats": [
   "des",
   "car"
  ],
  "descripcion": "Entre los cazadores, hay aquellos que comenzaron su camino para proteger la vida silvestre. El Pastor traza el camino para sus compañeros así como aprende a guiar el rebaño. Acompañado de una bestia como amigo y guardian, se mueve con precisión entre el fervor de la batalla.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "Permite adquirir un vínculo natural con una sola criatura domable del bestiario, convirtiéndola en un Guardian tras derrotarla y purificar su esencia.\nEl Pastor solo puede tener un Guardian a la vez.\nGuardian utiliza los mismos requisitos que el sistema de Invocaciones, pero gastando Carisma en lugar de Arcano.\nGuardian no necesita ser invocado, pues permanece siempre al lado del Pastor.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Destreza | 5 Carisma",
    "habilidades": [
     {
      "nombre": "Lazo I",
      "texto": "Obtienes +2 Destreza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Silbido",
    "requisitos": "10 Destreza | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Silbido",
      "texto": "Permite a un aliado en el campo de batalla moverse de inmediato a la posición del pastor.\nSolo funciona si el aliado está en un rango de 3 metros.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Destreza | 10 Carisma",
    "habilidades": [
     {
      "nombre": "Lazo II",
      "texto": "Obtienes +2 Destreza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Marcha Trazacaminos",
    "requisitos": "15 Destreza | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Marcha Trazacaminos",
      "texto": "Se mueve con precisión en todo camino.\nEs inmune a debuffos que limiten su movilidad. Guardian también gana este bono.\nCada turno que el usuario se mueva, Guardian puede moverse la misma distancia sin gastar acción.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Destreza | 15 Carisma",
    "habilidades": [
     {
      "nombre": "Lazo III",
      "texto": "Obtienes +2 Destreza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Voluntad Guardiana",
    "requisitos": "20 Destreza | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Voluntad Guardiana",
      "texto": "El vínculo con tu compañero animal se vuelve inseparable.\nLos buffs temporales que reciba el Pastor durante el combate, también aplicarán a Guardian.\nCada punto de Carisma del Pastor, se le suma como vida extra a Guardian.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Destreza | 20 Carisma",
    "habilidades": [
     {
      "nombre": "Bono De Clase Iv",
      "texto": "Lazo IV:\nObtienes +2 Destreza y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Llamado De Unión",
    "requisitos": "25 Destreza | 25 Carisma",
    "habilidades": [
     {
      "nombre": "Llamado de Unión",
      "texto": "Durante ese turno, el vínculo con su compañero animal se vuelve un arma letal.\nSus ataques de destreza suman un dado de ataque del Guardian [sin bonos ni magias].\nLos ataques de ambos ganan Daño Psíquico.",
      "accion": "menor",
      "cd": 15
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "saboteador",
  "nombre": "Saboteador",
  "stats": [
   "des",
   "int"
  ],
  "descripcion": "Un saboteador no solo marca la distancia con el arco, si no que se mantiene siempre por delante cuando de juegos psicológicos se trata. Detectan los planes del enemigo, cortan rutas de escape y vuelven futil cualquier atajo, encontrando puntos débiles ahí donde sería imposible.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "Puede usar Destreza para tiradas de Percepción y Detectar Sigilo en lugar de Inteligencia.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Destreza | 5 Inteligencia",
    "habilidades": [
     {
      "nombre": "Trampa Aguda I",
      "texto": "Obtienes +2 Destreza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Contraesquema",
    "requisitos": "10 Destreza | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Contraesquema",
      "texto": "Al acertar un ataque, marca a un objetivo.\nSi el marcado trata de usar una acción de movilidad (Entrar en Sigilo, Acercarse, Alejarse o Escapar) esta se cancelará. [Máx. una acción a la vez.]\nSe declara la habilidad antes de atacar.\nEl CD empieza una vez la habilidad haga efecto.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Destreza | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Trampa Aguda II",
      "texto": "Obtienes +2 Destreza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Paso En Falso",
    "requisitos": "15 Destreza | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Paso en falso",
      "texto": "Si su Inteligencia es mayor a la de su oponente y este usa la acción de Acercar o Alejar.",
      "accion": "defensiva",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Destreza | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Trampa Aguda III",
      "texto": "Obtienes +2 Destreza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Suspensión",
    "requisitos": "20 Destreza | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Suspención",
      "texto": "Lanza 3 flechas al aire. Si un oponente usa una acción de movilidad, recibe el impacto de una flecha.\nCada impacto de flecha inflige 1dDestreza [sin bonos] y aplica Stun por 1 turno.\nTras 3 turnos, las flechas restantes caen sobre un objetivo.\nLas flechas pueden ser defendidas con un dado de Constitución sin bonos.\nEl CD comienza cuando ya no hayan flechas",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Destreza | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Trampa Aguda IV",
      "texto": "Obtienes +2 Destreza y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Anulación Total",
    "requisitos": "25 Destreza | 25 Inteligencia",
    "habilidades": [
     {
      "nombre": "Anulación Total",
      "texto": "Ataca con 1dDestreza+1dInteligencia, ignora prioridades.\nAl impactar, durante 3 turnos:\nAnula una habilidad pasiva a elección.\nImpide que active una habilidad a elección.\nNo aplica para efectos de Reliquia ni de Items.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "vigilante",
  "nombre": "Vigilante",
  "stats": [
   "des",
   "con"
  ],
  "descripcion": "Entre los cazadores, aquellos de métodos sombríos y una voluntad implacable son llamados Vigilantes. Un Vigilante es una bestia que caza bestias, dibujan la línea entre los horrores que el resto de la civilización no debe observar, dispuesto sacrificar su propia vida para cumplir sus cometidos.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "Cada que pierda vida, gana +1d10 en su próxima defensa. No acumulable.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Destreza | 5 Constitución",
    "habilidades": [
     {
      "nombre": "Guardia Lúgubre I",
      "texto": "Obtienes +2 Destreza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Sobreesfuerzo",
    "requisitos": "10 Destreza | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Sobreesfuerzo",
      "texto": "Sacrifica 2.5% de HP máx.\nA cambio, suma 1d(½ Constitución) a su ataque durante ese turno.",
      "accion": "menor",
      "cd": 3
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Destreza | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Guardia Lúgubre II",
      "texto": "Obtienes +2 Destreza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Penitencia",
    "requisitos": "15 Destreza | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Penitencia",
      "texto": "Sacrifica 5% de HP máx. para marcar a un objetivo durante 3 turnos.\nGana +1d10 en sus ataques contra ese objetivo.\nCuando impacte un ataque contra el marcado, regenera a su HP un 1d(½ Constitución) sin modificadores.",
      "accion": "menor",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Destreza | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Guardia Lúgubre III",
      "texto": "Obtienes +2 Destreza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Mano Propia",
    "requisitos": "20 Destreza | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Mano Propia",
      "texto": "Tras defender un ataque, realiza un contraataque hacia su atacante.\nContraataca con un golpe de Destreza sin gastar turno que no puede ser defendido ni esquivado por habilidades.\nAplica Daño Sangrado.",
      "accion": "defensiva",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Destreza | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Guardia Lúgubre IV",
      "texto": "Obtienes +2 Destreza y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Retribución",
    "requisitos": "25 Destreza | 25 Constitución",
    "habilidades": [
     {
      "nombre": "Retribución",
      "texto": "Sacrifica 10% de HP máx. a cambio de ganar 3 cargas de Castigo. Se gastan al defender un ataque.\nGastar Castigo suma 1dDestreza (sin modificadores) a su tirada defensiva.\nSi no recibe daño del ataque rival: el atacante tendrá que defender su propio ataque como si fuera del Vigilante.\nEl CD empieza una vez se acaban las cargas.",
      "accion": "defensiva",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "montaraz",
  "nombre": "Montaraz",
  "stats": [
   "des",
   "des"
  ],
  "descripcion": "El Montaraz es la personificación del movimiento perpetuo y la adaptación. No necesita armadura pesada ni poder arcano; su mayor ventaja es una sincronía absoluta con el terreno que pisa. Capaz de predecir el peligro antes de que ocurra y de canalizar el poder de su entorno, un Montaraz convierte cualquier campo de batalla en su territorio soberano.",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Pasiva de clase",
      "texto": "Porta una comprensión total de su entorno.\nMientras pelee en una Base aliada y sus alrededores (hilo del canal), siempre empezará primero en la iniciativa.\nEs inmune a efectos de estado provocados por alteraciones al terreno.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "15 Destreza",
    "habilidades": [
     {
      "nombre": "Trotamundos I",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Clarividencia",
    "requisitos": "20 Destreza",
    "habilidades": [
     {
      "nombre": "Clarividencia",
      "texto": "Si tiene mayor Destreza que el oponente y este lo ataca.\nPuede esquivar automáticamente el ataque.\nNo aplica para ataques en área ni habilidades de tier superior.",
      "accion": "defensiva",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "25 Destreza",
    "habilidades": [
     {
      "nombre": "Trotamundos II",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Vendaval",
    "requisitos": "30 Destreza",
    "habilidades": [
     {
      "nombre": "Vendaval",
      "texto": "Fluye junto al viento para lanzar 2 ataques rápidos de Destreza.\nPuede dirigirlos a objetivos distintos, o concentrar ambos en un oponente como dos dados independientes.\nPor cada impacto, puede acercarse o alejarse un metro.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "35 Destreza",
    "habilidades": [
     {
      "nombre": "Trotamundos III",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Adaptación Estival",
    "requisitos": "40 Destreza",
    "habilidades": [
     {
      "nombre": "Adaptación Estival",
      "texto": "Absorbiendo los elementos del entorno, sus ataques de destreza ganan un tipo de daño extra durante 3 Turnos.\nSelecciona máx. 1:\nDaño Radiante, Daño Tóxico, Daño Gélido, Daño Eléctrico.",
      "accion": "menor",
      "cd": 9
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "45 Destreza",
    "habilidades": [
     {
      "nombre": "Trotamundos IV",
      "texto": "Obtienes +3 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Frontera Ancestral",
    "requisitos": "50 Destreza",
    "habilidades": [
     {
      "nombre": "Frontera Ancestral",
      "texto": "La experiencia acumulada por sus viajes otorga la capacidad de realizar una maniobra en el momento justo.\nPuede usar 2 Acciones Regulares.",
      "accion": "menor",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "danzador",
  "nombre": "Danzador",
  "stats": [
   "car",
   "fue"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Disciplina Artística",
      "texto": "Al realizar un ataque exitoso, recupera 1d10 de vida a un aliado específico. Máximo una vez por turno.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Carisma | 5 Fuerza",
    "habilidades": [
     {
      "nombre": "Capoeira I",
      "texto": "Obtienes +2 Carisma y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Armamento Danzante",
    "requisitos": "10 Carisma | 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Armamento Danzante",
      "texto": "Convierte sus instrumentos en armas de guerra.\nMembranofono/Idiofono : Gana Daño Contundente.\nCordofono/Aerofono : Gana Daño Cortante.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Carisma | 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Capoeira II",
      "texto": "Obtienes +2 Carisma y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Inspiración Cinética",
    "requisitos": "15 Carisma | 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Inspiración Cinética",
      "texto": "Movimientos que se convierten en vitalidad.\nAtaque de 1dCarisma + 1dFuerza.\nLa totalidad del daño infringido al oponente, se convierte en curación a un aliado específico.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Carisma | 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Capoeira III",
      "texto": "Obtienes +2 Carisma y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Rotación",
    "requisitos": "20 Carisma | 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Rotación",
      "texto": "Paso rotatorio que permite la acción aliada.\nRealiza un ataque de Carisma en área.\nSi acierta, permite a un aliado usar la acción de ataque normal de inmediato.\nEn su lugar, si se encuentra solo, el ataque sumará su dado de Fuerza.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Carisma | 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Capoeira IV",
      "texto": "Obtienes +2 Carisma y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Ultima Danza",
    "requisitos": "25 Carisma | 25 Fuerza",
    "habilidades": [
     {
      "nombre": "Última Danza",
      "texto": "Coordinación maestra de todos los movimientos.\nSuma su Fuerza como dado extra a todos sus aliados durante 3 turnos.\nLos enemigos a 2 metros comenzada la habilidad no podrán moverse ni escapar mientras esté activa.",
      "accion": "menor",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "orador",
  "nombre": "Orador",
  "stats": [
   "car",
   "des"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Retórica Punitiva",
      "texto": "Por cada ataque fallido contra ti, ganas 1d3 en ataque y defensa contra ese enemigo.\nSe acumula hasta un máximo de 1d12 por objetivo.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Carisma | 5 Destreza",
    "habilidades": [
     {
      "nombre": "Lengua Afilada I",
      "texto": "Obtienes +2 Carisma y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Noctua",
    "requisitos": "10 Carisma | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Noctua",
      "texto": "Una oración que presagia el fracaso enemigo.\nSe lanza usando el dado de Carisma (Sin bonificadores).\nSi impacta, reduce la Defensa del objetivo en 1d10.\nAumenta en +1d3 adicional por cada 10 puntos de Destreza.\nEl efecto dura 2 turnos.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Carisma | 10 Destreza",
    "habilidades": [
     {
      "nombre": "Lengua Afilada II",
      "texto": "Obtienes +2 Carisma y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Verso Claro",
    "requisitos": "15 Carisma | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Verso Claro",
      "texto": "Una palabra perfecta en el instante justo.\nTiras un dado de Carisma + Destreza (Sin bonificadores). Si supera el ataque total del enemigo, interrumpes su acción y la cancelas.\nEl objetivo pierde su acción y cualquier carga mágica utilizada (Si es que utilizó una).",
      "accion": "defensiva",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Carisma | 15 Destreza",
    "habilidades": [
     {
      "nombre": "Lengua Afilada III",
      "texto": "Obtienes +2 Carisma y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Verso Oscuro",
    "requisitos": "20 Carisma | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Verso Oscuro",
      "texto": "La melodía se vuelve cuchilla.\nAtacas usando Carisma + Destreza.\nSi impacta, causa daño y aplica daño de tipo Sangrado durante 3 turnos.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Carisma | 20 Destreza",
    "habilidades": [
     {
      "nombre": "Lengua Afilada Suprema",
      "texto": "Obtienes +2 Carisma y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Último Verso",
    "requisitos": "25 Carisma | 25 Destreza",
    "habilidades": [
     {
      "nombre": "Último Verso",
      "texto": "La sentencia final del discurso.\nAcumulas el ataque durante 2 turnos sin atacar.\nAl liberarlo, usas Carisma + Destreza (Con bonos).\nTodo efecto de estado sobre el objetivo aumenta su duración en +2.\nTodo bono activo (salvo reliquias y bendiciones), es eliminado.\nEl efecto dura 4 turnos. Si se activa un efecto de estado que debería durar más que el efecto de la habilidad, mantendrá su efecto como lo habría hecho con la habilidad activa.\nAcción Mayor | CD: 12 turnos.",
      "accion": null,
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "adalid",
  "nombre": "Adalid",
  "stats": [
   "car",
   "con"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Presencia del Adalid",
      "texto": "Si marcas un objetivo y este ataca, todo el equipo obtiene 1d15 adicional en defensa contra ese objetivo.",
      "accion": "menor",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Carisma | 5 Constitución",
    "habilidades": [
     {
      "nombre": "Voluntad Protectora I",
      "texto": "Obtienes +2 Carisma y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Refracción",
    "requisitos": "10 Carisma | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Refracción",
      "texto": "Desvío absoluto de la agresión.\nPuedes defender usando libremente Carisma o Constitución.\nSi la defensa es exitosa, el ataque dirigido contra ti se refleja contra el agresor. El agresor puede defenderse del ataque.",
      "accion": "defensiva",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Carisma | 10 Constitución",
    "habilidades": [
     {
      "nombre": "Voluntad Protectora II",
      "texto": "Obtienes +2 Carisma y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Coraza Protectora",
    "requisitos": "15 Carisma | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Coraza Protectora",
      "texto": "Proyección defensiva del espíritu.\nOtorgas una sobrearmadura determinada por 1dCarisma sin bonificadores.\nNo acumulable.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Carisma | 15 Constitución",
    "habilidades": [
     {
      "nombre": "Voluntad Protectora III",
      "texto": "Obtienes +2 Carisma y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Prisma",
    "requisitos": "20 Carisma | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Prisma",
      "texto": "Amplificación del castigo enemigo.\nTodo efecto de estado aplicado a un enemigo, aumenta su duración en +2 turnos.\nSolo aplica si el Adalid posee mayor Constitución que el objetivo.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Carisma | 20 Constitución",
    "habilidades": [
     {
      "nombre": "Voluntad Protectora Suprema",
      "texto": "Obtienes +2 Carisma y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Cristalización",
    "requisitos": "25 Carisma | 25 Constitución",
    "habilidades": [
     {
      "nombre": "Cristalización",
      "texto": "El enemigo se vuelve el ancla de la salvación.\nAtacas a un objetivo usando Carisma + Constitución (Sin bonificaciones).\nSi impacta, queda paralizado (No podrá atacar, pero si defenderse) durante 2 turnos.\nMientras dure la parálisis, todo daño infligido al objetivo se convierte en HP para los aliados.\nAcción Mayor | CD: 12 turnos.",
      "accion": null,
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "apotecario",
  "nombre": "Apotecario",
  "stats": [
   "car",
   "int"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Medicina de Emergencia",
      "texto": "Toda sanación realizada a un objetivo con menos del 50% de HP máximo, cura un +25% adicional.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Carisma | 5 Inteligencia",
    "habilidades": [
     {
      "nombre": "Formación Médica I",
      "texto": "Obtienes +2 Carisma y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Ofidiana",
    "requisitos": "10 Carisma | 10 Inteligencia",
    "habilidades": [
     {
      "nombre": "Ofidiana",
      "texto": "Tratamiento inmediato de trauma físico.\nUsando tu dado de Inteligencia (stat sin bonificadores), sanas a un único objetivo.\nElimina efectos de estado porcentuales.",
      "accion": "regular",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "10 Carisma | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Formación Médica II",
      "texto": "Obtienes +2 Carisma y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Mantención Vital",
    "requisitos": "15 Carisma | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Mantención Vital",
      "texto": "Reanimación clínica bajo presión.\nUn aliado que llegue a 0 HP, puede ser reanimado.\nRecupera HP equivalentes a 1dCarisma.\nEl Apotecario no puede realizar acciones durante 2 turnos.\nPasados los dos turnos, el aliado no podrá moverse ni accionar por 1 turno.\nSi el Apotecario tiene mayor Inteligencia que el reanimado, este puede moverse inmediatamente.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Carisma | 15 Inteligencia",
    "habilidades": [
     {
      "nombre": "Formación Médica III",
      "texto": "Obtienes +2 Carisma y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Transmutación Universal",
    "requisitos": "20 Carisma | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Transmutación Universal",
      "texto": "Neutralización química total.\nElimina automáticamente todos los efectos de estado de hasta 3 objetivos.\nSi se usa de forma preventiva, otorga de inmunidad a efectos de estado durante 3 turnos (salvo por Reliquias).",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Carisma | 20 Inteligencia",
    "habilidades": [
     {
      "nombre": "Formación Médica Suprema",
      "texto": "Obtienes +2 Carisma y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Catalizar",
    "requisitos": "25 Carisma | 25 Inteligencia",
    "habilidades": [
     {
      "nombre": "Catalizar",
      "texto": "Optimización metabólica avanzada.\nMarcas hasta 3 objetivos.\nLos objetivos regeneran 1d5 HP por turno.\nLa regeneración aumenta en +d1 por cada 10 puntos de Carisma que posea el Apotecario.",
      "accion": "regular",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "clerigo",
  "nombre": "Clérigo",
  "stats": [
   "car",
   "arc"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Gracia Vital",
      "texto": "Cada aliado que reciba una sanación proveniente del Clérigo, obtiene 1d15 de Sobrearmadura no regenerable.\nEsta sobrearmadura no se acumula consigo misma.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Carisma | 5 Arcano",
    "habilidades": [
     {
      "nombre": "Devoción Arcana I",
      "texto": "Obtienes +2 Carisma y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Purga",
    "requisitos": "10 Carisma | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Purga",
      "texto": "Limpias el cuerpo y el espíritu de un aliado.\nElimina cualquier efecto de estado negativo sobre un aliado (excepto los provenientes de Reliquias).\nAdicionalmente, sana al objetivo en 1d10 HP.",
      "accion": "regular",
      "cd": 4
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Carisma | 10 Arcano",
    "habilidades": [
     {
      "nombre": "Devoción Arcana II",
      "texto": "Obtienes +2 Carisma y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Aura Vital",
    "requisitos": "15 Carisma | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Aura Vital",
      "texto": "Un campo arcano que mantiene al grupo con vida.\nDurante 4 turnos se crea un aura de curación constante.\nCada sanación realizada dentro del aura, cura 1d10 adicional (lanzado por el Clérigo).\nLos aliados dentro del aura reciben 25% de reducción de daño de todo tipo.\nSe debe de estar a al menos de 2 metros para recibir los beneficios del aura.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Carisma | 15 Arcano",
    "habilidades": [
     {
      "nombre": "Devoción Arcana III",
      "texto": "Obtienes +2 Carisma y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Fuente De Vida",
    "requisitos": "20 Carisma | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Fuente de Vida",
      "texto": "Transformas el daño en curación.\nMarcas a un enemigo.\nDurante 3 turnos, todo el daño que reciba es convertido en HP para los aliados en un rango máximo de 2 metros del enemigo.\nLa curación no puede exceder el HP máximo de cada personaje.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Carisma | 20 Arcano",
    "habilidades": [
     {
      "nombre": "Devoción Arcana Suprema",
      "texto": "Obtienes +2 Carisma y +1 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Bendición Total",
    "requisitos": "25 Carisma | 25 Arcano",
    "habilidades": [
     {
      "nombre": "Bendición",
      "texto": "Un milagro canalizado mediante poder arcano puro.\nLanzas 1dCarisma + 1dArcano.\nEl resultado se convierte en una restauración total de HP para todos los aliados.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "bardo",
  "nombre": "Bardo",
  "stats": [
   "car",
   "car"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Melodía Inspiradora",
      "texto": "Mientras el Bardo esté recitando una melodía, todos los aliados del escuadrón obtienen 1d10 adicional en sus tiradas de ataque y defensa. No acumulable.\nEste bono NO se aplica al propio Bardo.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "15 Carisma",
    "habilidades": [
     {
      "nombre": "Presencia Escénica I",
      "texto": "Obtienes +3 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Pirotecnia",
    "requisitos": "20 Carisma",
    "habilidades": [
     {
      "nombre": "Pirotecnia",
      "texto": "Marcas hasta tres aliados con una melodía explosiva.\nDurante 3 turnos, todo el daño que inflijan genera un daño adicional de +1d15.\nEl tipo de daño se determina con 1d3:\n1 – Sagrado\n2 – Psíquico\n3 – Anómalo",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "25 Carisma",
    "habilidades": [
     {
      "nombre": "Presencia Escénica II",
      "texto": "Obtienes +3 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Órdago",
    "requisitos": "30 Carisma",
    "habilidades": [
     {
      "nombre": "Órdago",
      "texto": "Una melodía agresiva que fuerza mejores resultados críticos.\nDurante 3 turnos, la probabilidad de crítico en los dados de daño del grupo se reduce del 75% al 60% del dado.\nAplica a todos los aliados.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "35 Carisma",
    "habilidades": [
     {
      "nombre": "Presencia Escénica III",
      "texto": "Obtienes +3 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Lamento",
    "requisitos": "40 Carisma",
    "habilidades": [
     {
      "nombre": "Lamento",
      "texto": "Una canción devastadora que empuja al grupo más allá del límite.\nDurante 3 turnos, todos los aliados ganan +1d15 adicional en todas sus tiradas de Ataque y Defensa.\nNo afecta a invocaciones, monturas o entidades similares.\nPor cada turno adicional, ya sea aliado o propio en el que intentes extender la melodía, pierdes -15 HP de forma constante.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "45 Carisma",
    "habilidades": [
     {
      "nombre": "Presencia Escénica Suprema",
      "texto": "Obtienes +3 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Réquiem Exaltado",
    "requisitos": "50 Carisma",
    "habilidades": [
     {
      "nombre": "Réquiem Exaltado",
      "texto": "Un acto final que sacrifica al intérprete para elevar al grupo.\nPor 1 turno, eres completamente invulnerable.\nTodos los aliados son purgados de cualquier efecto maligno (excepto los provenientes de Reliquias).\nTras el efecto, sufres -1d10 a Constitución durante 3 turnos y pierdes el 25% de la vida máxima hasta el final del combate.\nLos aliados obtienen ese mismo bono (+1d10) en todas sus tiradas durante 3 turnos.",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "nigromante",
  "nombre": "Nigromante",
  "stats": [
   "arc",
   "des"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Maestro de la Muerte",
      "texto": "Toda criatura no-muerta a tu control, recupera +2 PS de forma pasiva. No acumulable con otros Nigromantes.\nPermite el uso del sistema de Nigromancia",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Arcano, 5 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Nigromante I",
      "texto": "Obtienes +2 Arcano y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Pesadilla Andante",
    "requisitos": "10 Arcano, 10 Destreza",
    "habilidades": [
     {
      "nombre": "Pesadilla Andante",
      "texto": "Permite que las criaturas no-muertas a tu control, obtengan +1d(1/3 Estadística de Destreza del usuario) a su tirada de ataque general durante 1 turno.\nAfecta a todos los no-muertos controlados por el Nigromante.\nSolo si tu Destreza es mayor que la del rival.",
      "accion": "menor",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Arcano, 10 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Nigromante II",
      "texto": "Obtienes +2 Arcano y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Desgarro Del Alma",
    "requisitos": "15 Arcano, 15 Destreza",
    "habilidades": [
     {
      "nombre": "Desgarro del Alma",
      "texto": "Golpe usando 1dArcano + 1d(1/2 Destreza del usuario), causando daño de Sangrado durante 3 turnos.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Arcano, 15 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Nigromante III",
      "texto": "Obtienes +2 Arcano y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Profanar",
    "requisitos": "20 Arcano, 20 Destreza",
    "habilidades": [
     {
      "nombre": "Maestro de la Muerte",
      "texto": "Tu control sobre los no-muertos mejora, y obtienes la capacidad de levantar un segundo sempiterno.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Arcano, 20 Destreza",
    "habilidades": [
     {
      "nombre": "Maestría Nigromante IV",
      "texto": "Obtienes +2 Arcano y +1 Destreza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Sombras De Los Muertos",
    "requisitos": "25 Arcano, 25 Destreza",
    "habilidades": [
     {
      "nombre": "Gran Sempiterno",
      "texto": "Eres capaz de fusionar a dos sempiternos, fusionando las estadísticas (sumándolas y posteriormente debiéndose dividir en /2) y permitiendo que conserven sus anteriores habilidades.\nSolo se puede tener un Gran Sempiterno al mismo tiempo\nLos dos sempiternos no se podrán dividir y, en caso de que el gran sempiterno muera, no podrá ser revivido.\nCuesta el equivalente sumado de ambos sempiternos anteriores, restando un -25% en su valor total.\nEn caso de ser en combate, tomará dos turnos como Acción Regular del nigromante para así realizarse.\nSolo se podrá tener otro Gran Sempiterno una vez que muera el que ya posee el Nigromante.",
      "accion": "regular",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "invocador",
  "nombre": "Invocador",
  "stats": [
   "arc",
   "int"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Maestro de Invocación",
      "texto": "Las invocaciones cuestan un 25% de Arcano menos para ser convocadas.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Arcano, 5 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Invocador I",
      "texto": "Obtienes +2 Arcano y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Refuerzo",
    "requisitos": "10 Arcano, 10 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Refuerzo",
      "texto": "Tus invocaciones tienen +1d5 en sus dados, aumentando en +1d2 por cada 10 puntos de Inteligencia que tengas.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Arcano, 10 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Invocador II",
      "texto": "Obtienes +2 Arcano y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Llamado De Enjambre",
    "requisitos": "15 Arcano, 15 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Llamado de Enjambre",
      "texto": "Convoca de forma simultánea hasta 2 invocaciones en un mismo turno.\nAumenta en +1 por cada 10 puntos de Arcano que poseas.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Arcano, 15 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Invocador III",
      "texto": "Obtienes +2 Arcano y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Voluntad Sincronizada",
    "requisitos": "20 Arcano, 20 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Voluntad Sincronizada",
      "texto": "Tus invocaciones obtienen un bono de daño de +1d20 durante 3 turnos.",
      "accion": "menor",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Arcano, 20 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Maestría Invocador IV",
      "texto": "Obtienes +2 Arcano y +1 Inteligencia permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Dominio De Enjambre",
    "requisitos": "25 Arcano, 25 de Inteligencia",
    "habilidades": [
     {
      "nombre": "Dominio de Enjambre",
      "texto": "La primer criatura invocada, no tendrá costo de Arcano y absorberá el 25% del daño total hecho al invocador.\nEl daño absorbido, no es defendible.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "druida",
  "nombre": "Druida",
  "stats": [
   "arc",
   "con"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Flujo Natural",
      "texto": "Puedes hablar con cualquier criatura del bestiario y, según la conversación, reducir sus unidades de domesticación en un -25%.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Arcano, 5 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Druida I",
      "texto": "Obtienes +2 Arcano y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Dominio Del Terreno",
    "requisitos": "10 Arcano, 10 Constitución",
    "habilidades": [
     {
      "nombre": "Dominio del Terreno",
      "texto": "Durante 2 turnos estático, creas un área de control donde tus aliados obtienen +1d5 en ataques/defensas y los enemigos -1d5 en sus ataques/defensas. El efecto dura hasta 4 turnos, donde no podrás usar acciones de movilidad ni sigilo.\nEl bono puede aumentar hasta 1d10, incrementándose en 1 por cada 10 puntos de Constitución que tengas.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Arcano, 10 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Druida II",
      "texto": "Obtienes +2 Arcano y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Resiliencia Del Ciclo",
    "requisitos": "15 Arcano, 15 Constitución",
    "habilidades": [
     {
      "nombre": "Resiliencia del Ciclo",
      "texto": "Durante 2 turnos, todos tus aliados reciben un bono de reducción de daño de -1d20.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Arcano, 15 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Druida III",
      "texto": "Obtienes +2 Arcano y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Cuerpo De La Naturaleza",
    "requisitos": "20 Arcano, 20 Constitución",
    "habilidades": [
     {
      "nombre": "Cuerpo de la Naturaleza",
      "texto": "Obtienes inmunidad pasiva al daño de tipo Tóxico (Solo el efecto).\nSi has consumido 5 criaturas (dificultad baja, media o alta), puedes transformarte libremente en ellas y obtener sus estadísticas. Esas estadísticas no se suman a las tuyas, sino que las reemplazan. El efecto dura hasta el final del combate o hasta que el conjurador decida volver a la normalidad. Puedes almacenar hasta un máximo de 5 criaturas a la vez entre tus posibilidades, y no afecta a Karníferos.",
      "accion": "regular",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Arcano, 20 Constitución",
    "habilidades": [
     {
      "nombre": "Maestría Druida IV",
      "texto": "Obtienes +2 Arcano y +1 Constitución permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Cuerpo De La Bestia",
    "requisitos": "25 Arcano, 25 Constitución",
    "habilidades": [
     {
      "nombre": "Cuerpo de la Bestia",
      "texto": "Puedes devorar a una bestia (dificultad baja-media-alta) y tomar hasta 3 habilidades a elección para usarlas libremente. No funciona con pasivas. La bestia debe ser asesinada y devorada tras el combate.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "brujo",
  "nombre": "Brujo",
  "stats": [
   "arc",
   "car"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Canalización Profana",
      "texto": "En lugar de lanzar hechizos con la estadística de Arcano, puedes lanzarlos con tu estadística de Carisma.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Carisma, 5 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Brujo I",
      "texto": "Obtienes +2 Arcano y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Condenar",
    "requisitos": "10 Carisma, 10 Arcano",
    "habilidades": [
     {
      "nombre": "Condenar",
      "texto": "Mientras tengas más Carisma que el rival, lanzas una fuerte cadena que mantiene estáticos a los enemigos, forzándolos a atacar a distancia por 1 turno. No podrán usar hechizos en ese turno.\nCada enemigo encadenado potencia 1d5 tu Arcano (no acumulable indefinidamente, solo la primera vez que afectas a cada enemigo). El buff desaparece al final del combate. Los enemigos pueden salvarse del agarre al realizar una tirada de Constitución (Afectado) VS Carisma (Conjurador), ambos sin bonificadores.",
      "accion": "menor",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Carisma, 10 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Brujo II",
      "texto": "Obtienes +2 Arcano y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Penitencia",
    "requisitos": "15 Carisma, 15 Arcano",
    "habilidades": [
     {
      "nombre": "Penitencia",
      "texto": "Sacrifica 25% de tu HP máximo, HP de un aliado o invocación de forma permanente para purgar efectos de estado. No afecta a Reliquias\nLa HP sacrificada no se podrá recuperar durante el combate.",
      "accion": "menor",
      "cd": 6
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Carisma, 15 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Brujo III",
      "texto": "Obtienes +2 Arcano y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Incensario",
    "requisitos": "20 Carisma, 20 Arcano",
    "habilidades": [
     {
      "nombre": "Incensario",
      "texto": "Por cada turno estático sin atacar ni defender, tus aliados ganan como bono un 25% de tu dado de Arcano durante los siguientes 3 turnos. Mantenerlo cuenta como acción Regular en cada turno",
      "accion": "regular",
      "cd": 7
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Carisma, 20 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Brujo IV",
      "texto": "Obtienes +2 Arcano y +1 Carisma permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Nuevo Pacto",
    "requisitos": "25 Carisma, 25 Arcano",
    "habilidades": [
     {
      "nombre": "Nuevo Pacto",
      "texto": "Protege a un aliado a elección, otorgándoles tu estadística de Carisma como un dado adicional en todas sus tiradas de Ataque y Defensa.\nRequiere pacto de sangre, gastando un 10% de vida máxima no recuperable (Por parte de ambos) hasta el final del combate.",
      "accion": "regular",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "mago-de-guerra",
  "nombre": "Mago De Guerra",
  "stats": [
   "arc",
   "fue"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Maestro del Caos Arcano",
      "texto": "Todos los hechizos de nivel superior a Avanzado causan daño en área. El área del ataque, está limitado a la cantidad máxima de metros que el hechizo es capaz de alcanzar. (Alcance máximo base: 2 metros)",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "10 Arcano, 5 Fuerza",
    "habilidades": [
     {
      "nombre": "Maestría Mago de Guerra I",
      "texto": "Obtienes +2 Arcano y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Explosión Anómala",
    "requisitos": "10 Arcano, 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Explosión Anómala",
      "texto": "Creas una gran explosión en área, usando 1dArcano + 1dFuerza y derribando a los oponentes un turno, imposibilitando que puedan atacar.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "15 Arcano, 10 Fuerza",
    "habilidades": [
     {
      "nombre": "Maestría Mago de Guerra II",
      "texto": "Obtienes +2 Arcano y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Pilar Chirinka",
    "requisitos": "15 Arcano, 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Pilar Chirinka",
      "texto": "Invoca una torre que afecta a todos los rivales, y permite que tus ataques ganen otro tipo de daño de forma pasiva (Gélido, Tóxico, Anómalo o Debilitante) hasta que sea destruida.\nHP de la torre = Fuerza x2.",
      "accion": "regular",
      "cd": 10
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "20 Arcano, 15 Fuerza",
    "habilidades": [
     {
      "nombre": "Maestría Mago de Guerra III",
      "texto": "Obtienes +2 Arcano y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Infierno Desatado",
    "requisitos": "20 Arcano, 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Infierno Desatado",
      "texto": "Concentras la anomalía y permite causar daño Gélido, Tóxico, Anómalo o Debilitante, decidido con un 1d4. Ataca con un 1dArcano + 1dFuerza. Permite sumar una Chispa al ataque.",
      "accion": "regular",
      "cd": 12
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "25 Arcano, 20 Fuerza",
    "habilidades": [
     {
      "nombre": "Maestría Mago de Guerra IV",
      "texto": "Obtienes +2 Arcano y +1 Fuerza permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Explosión De Crisol",
    "requisitos": "25 Arcano, 25 Fuerza",
    "habilidades": [
     {
      "nombre": "Explosión de Crisol",
      "texto": "Libera un poderoso rayo en área, golpeando a cada enemigo con daño Gélido, Tóxico, Anómalo o Debilitante (1d4). El daño del rayo se calcula con lo siguiente: 1dArcano + 1dFuerza + 1d20.",
      "accion": "regular",
      "cd": 14
     }
    ],
    "tipo": "habilidad"
   }
  ]
 },
 {
  "id": "mago",
  "nombre": "Mago",
  "stats": [
   "arc",
   "arc"
  ],
  "descripcion": "",
  "tiers": [
   {
    "tier": 0,
    "nombre": "Pasiva de clase",
    "requisitos": "",
    "habilidades": [
     {
      "nombre": "Maestría Arcana Inicial",
      "texto": "La primera vez que lanzas un hechizo de un nivel inferior a Maestro, no consume carga. Solo funciona 1 vez por combate.",
      "accion": "pasiva",
      "cd": "combate"
     }
    ],
    "tipo": "pasiva"
   },
   {
    "tier": 1,
    "nombre": "Bono De Clase I",
    "requisitos": "15 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Mago I",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 2,
    "nombre": "Concentración Arcana",
    "requisitos": "20 Arcano",
    "habilidades": [
     {
      "nombre": "Concentración Arcana",
      "texto": "Puedes recargar una carga de un hechizo (Menor, Avanzado o Experto) siempre que no ataques durante los siguientes 2 turnos.",
      "accion": "regular",
      "cd": 8
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 3,
    "nombre": "Bono De Clase Ii",
    "requisitos": "25 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Mago II",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 4,
    "nombre": "Hechizo Re-Dirigido",
    "requisitos": "30 Arcano",
    "habilidades": [
     {
      "nombre": "Hechizo Re-dirigido",
      "texto": "Si fallas un ataque, puedes redirigirlo al objetivo original u otro disponible.\nEl objetivo no podrá esquivar con ninguna habilidad o magia, pero sí defender. Si impacta, inflige solo 50% de daño.",
      "accion": "menor",
      "cd": 4
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 5,
    "nombre": "Bono De Clase Iii",
    "requisitos": "35 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Mago III",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 6,
    "nombre": "Cambio De Hechizo",
    "requisitos": "40 Arcano",
    "habilidades": [
     {
      "nombre": "Cambio de Hechizo/Chispa",
      "texto": "Puedes cambiar un único hechizo o chispa previamente elegida.",
      "accion": "menor",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   },
   {
    "tier": 7,
    "nombre": "Bono De Clase Iv",
    "requisitos": "45 Arcano",
    "habilidades": [
     {
      "nombre": "Maestría Mago IV",
      "texto": "Obtienes +3 Arcano permanente.",
      "accion": "pasiva",
      "cd": null
     }
    ],
    "tipo": "bono"
   },
   {
    "tier": 8,
    "nombre": "Colapso Arcano",
    "requisitos": "50 Arcano",
    "habilidades": [
     {
      "nombre": "Colapso Arcano",
      "texto": "Durante 3 turnos, los hechizos de nivel Menor, Avanzado y Experto no consumen carga.\nLos hechizos de nivel Maestro no consumen carga una única vez.",
      "accion": "menor",
      "cd": "combate"
     }
    ],
    "tipo": "habilidad"
   }
  ]
 }
];
