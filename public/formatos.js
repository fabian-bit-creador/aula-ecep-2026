// Presentación y revisión de casos del banco original. No cambia índices ni claves.
const layouts = {
 "ECEP 2020 · P18": {
  "blocks": [
   "Lea la siguiente liquidación de sueldo:",
   [
    [
     "DESCRIPCION",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$1 205 000"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "Jornada semanal",
     "45"
    ],
    [
     "Horas extras",
     "60"
    ],
    [
     "Horas extras 50 %",
     "$562 333"
    ],
    [
     "Aguinaldo",
     "$60 000"
    ],
    [
     "Gratificación convenida 30 %",
     "$119 146"
    ],
    [
     "Movilización",
     "$30 000"
    ],
    [
     "Viático",
     "$40 000"
    ],
    [
     "Colación",
     "$50 000"
    ],
    [
     "Asignación pérdida de caja",
     "$50 000"
    ],
    [
     "Bono producción",
     "$50 000"
    ]
   ],
   "Considerando los datos presentados, ¿cuánto es el monto del total imponible?"
  ],
  "steps": [
   "Suma sueldo, horas extras, aguinaldo, gratificación y bono.",
   "$1.205.000 + $562.333 + $60.000 + $119.146 + $50.000 = $1.996.479.",
   "Movilización, viático, colación y pérdida de caja se tratan como compensaciones."
  ]
 },
 "ECEP 2020 · P19": {
  "blocks": [
   "Se detectó un error en el cálculo de los haberes de una trabajadora que tiene cuatro hijos y dos años de antigüedad en una empresa. La información de su liquidación de sueldo es la siguiente:",
   [
    [
     "DESCRIPCIÓN",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$2 650 000"
    ],
    [
     "Comisiones por producción",
     "$900 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Colación",
     "$280 000"
    ],
    [
     "Asignación familiar",
     "$8 796"
    ],
    [
     "AFP",
     "$243 403"
    ],
    [
     "Isapre",
     "$148 416"
    ]
   ],
   "Corrigiendo el error, ¿cuánto sería el monto de los haberes de la trabajadora?"
  ],
  "steps": [
   "Por el nivel de ingresos la clave excluye la asignación familiar.",
   "Suma $2.650.000 + $900.000 + $109.250 + $280.000 = $3.939.250.",
   "La colación sí entra al total de haberes.",
   "AFP y salud son descuentos."
  ]
 },
 "ECEP 2020 · P20": {
  "blocks": [
   "Una vendedora de una tienda percibe, los siguientes ingresos de su empleador, durante el mes de noviembre:",
   [
    [
     "DETALLE HABERES",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$700 000"
    ],
    [
     "Comisiones por venta",
     "$80 000"
    ],
    [
     "Gratificación legal",
     "$126 505"
    ],
    [
     "Bono término de negociación colectiva",
     "$350 000"
    ],
    [
     "Asignación locomoción",
     "$40 000"
    ],
    [
     "Asignación colación",
     "$50 000"
    ]
   ],
   "Considerando la información anterior, ¿cuánto es el monto de haberes imponibles a pagar?"
  ],
  "steps": [
   "El bono de término de negociación también remunera.",
   "$700.000 + $80.000 + $126.505 + $350.000 = $1.256.505.",
   "Agregar locomoción y colación daría los haberes totales."
  ]
 },
 "ECEP 2020 · P21": {
  "blocks": [
   "Se tienen los siguientes antecedentes de un trabajador con contrato indefinido:",
   [
    [
     "HABERES",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$3 200 000"
    ],
    [
     "Bono",
     "$450 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Horas extras",
     "-"
    ],
    [
     "Colación",
     "$200 000"
    ],
    [
     "Movilización",
     "$100 000"
    ],
    [
     "Viático",
     "$300 000"
    ],
    [
     "Total",
     "$4 369 146"
    ]
   ],
   "Considerando:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo mínimo",
     "$301 000"
    ],
    [
     "AFP",
     "11,44 %"
    ],
    [
     "Valor UF",
     "$27 762,55"
    ],
    [
     "Tope imponible seguro de cesantía",
     "118,9 UF"
    ],
    [
     "Tope AFP",
     "79,2 UF"
    ]
   ],
   "De acuerdo con los datos anteriores, ¿cuál es el monto del seguro de cesantía del trabajador?"
  ],
  "steps": [
   "El imponible de $3.769.146 excede el tope de cesantía.",
   "Usa la base menor y aplica la tasa del trabajador.",
   "118,9 × $27.762,55 × 0,006 ≈ $19.806."
  ]
 },
 "ECEP 2020 · P22": {
  "blocks": [
   "Lea los siguientes datos de la remuneración de un trabajador, donde se calculó con error el seguro de cesantía:",
   [
    [
     "DESCRIPCIÓN",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$3 100 000"
    ],
    [
     "Bono",
     "$435 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Colación",
     "$200 000"
    ],
    [
     "Movilización",
     "$100 000"
    ],
    [
     "Viático",
     "$300 000"
    ],
    [
     "Cotización AFP",
     "$298 608"
    ],
    [
     "APV",
     "$250 000"
    ],
    [
     "Cotización isapre",
     "$338 855"
    ],
    [
     "Seguro de cesantía",
     "$22 615"
    ],
    [
     "Anticipo bono",
     "$100 000"
    ]
   ],
   "Considerar:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo mínimo",
     "$320 500 brutos"
    ],
    [
     "AFP",
     "12,97 %"
    ],
    [
     "Valor UF",
     "$28 716,520"
    ],
    [
     "Tope AFP",
     "80,2 UF"
    ],
    [
     "Tope seguro de cesantía",
     "120,4 UF"
    ]
   ],
   "De acuerdo con los datos anteriores, ¿cuánto es el monto correcto del seguro de cesantía del trabajador?"
  ],
  "steps": [
   "El imponible suma $3.654.146 y supera el límite.",
   "Calcula 120,4 × $28.716,52 × 0,006 ≈ $20.745.",
   "El APV y el anticipo no reducen esta base."
  ]
 },
 "ECEP 2020 · P24": {
  "blocks": [
   "Observe la siguiente liquidación de sueldo: LIQUIDACIÓN DE REMUNERACIONES PERIODO: MARZO 2017",
   "NOMBRE: FDG CARGO: Jefa de sección · Contrato indefinido",
   [
    [
     "Haber",
     "Monto",
     "Descuento o base",
     "Monto"
    ],
    [
     "Sueldo base",
     "$1 700 000",
     "AFP",
     "$172 096"
    ],
    [
     "Gratificación legal",
     "$104 500",
     "Isapre",
     "$120 467"
    ],
    [
     "Ausencias y retrasos",
     "$83 542",
     "Comisión AFP",
     "$13 251"
    ],
    [
     "",
     "",
     "Seguro cesantía",
     "$10 326"
    ],
    [
     "",
     "",
     "Ahorro Previsional Voluntario",
     "$100 000"
    ],
    [
     "Asignación locomoción",
     "$30 000",
     "Impuesto único",
     "$23 705"
    ],
    [
     "Asignación colación",
     "$60 000",
     "Descuentos legales",
     "$439 846"
    ],
    [
     "Bono productividad",
     "$170 000",
     "Base tributable",
     "$1 304 818"
    ],
    [
     "",
     "",
     "Cuota sindical",
     "$8 000"
    ],
    [
     "",
     "",
     "OTROS DESCUENTOS",
     "$8 000"
    ],
    [
     "TOTAL HABERES",
     "$1 980 958",
     "TOTAL DESCUENTOS",
     "$447 846"
    ],
    [
     "",
     "",
     "SUELDO LÍQUIDO",
     "$1 533 113"
    ]
   ],
   [
    [
     "Indicador",
     "Valor",
     "Cotización",
     "Tasa"
    ],
    [
     "Valor UF $",
     "$26 551",
     "AFP",
     "10 %"
    ],
    [
     "Tope imponible",
     "75,7 UF",
     "Comisión AFP",
     "0,77 %"
    ],
    [
     "Sueldo mínimo",
     "$264 000",
     "Isapre",
     "7%"
    ]
   ],
   "Monto de Cálculo del Impuesto Único de Segunda Categoría",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja"
    ],
    [
     "—",
     "$625.968,00",
     "Exento",
     "—"
    ],
    [
     "$ 625 968,01",
     "$1 391 040,00",
     "0,04",
     "$25 038,72"
    ],
    [
     "$1 391 040,01",
     "$2 318 400,00",
     "0,08",
     "$80 680,32"
    ],
    [
     "$2 318 400,01",
     "$3 245 760,00",
     "0,135",
     "$208 192,32"
    ]
   ],
   "De acuerdo con los datos anteriores, ¿qué error se observa en la liquidación de sueldo?"
  ],
  "steps": [
   "El 10 % de AFP registrado revela una base de unos $1.720.960.",
   "Coincide con sueldo más gratificación menos ausencias.",
   "Falta sumar el bono de $170.000 para llegar a $1.890.958 imponibles."
  ]
 },
 "ECEP 2020 · P25": {
  "blocks": [
   "Una empresa requiere calcular el valor de las vacaciones de un trabajador con contrato indefinido que será desvinculado. Para ello, cuenta con los siguientes datos:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$2 200 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Comisiones marzo",
     "$323 000"
    ],
    [
     "Comisiones abril",
     "$150 000"
    ],
    [
     "Comisiones mayo",
     "$280 000"
    ],
    [
     "Colación",
     "$80 000"
    ],
    [
     "Movilización",
     "$60 000"
    ],
    [
     "Fecha inicio contrato",
     "01 de febrero 2017"
    ],
    [
     "Fecha término contrato",
     "03 de junio 2019"
    ],
    [
     "Vacaciones tomadas",
     "30 días corridos"
    ]
   ],
   "Junio de 2019",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "",
     "",
     "",
     "1",
     "2"
    ],
    [
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    [
     "10",
     "11",
     "12",
     "13",
     "14",
     "15",
     "16"
    ],
    [
     "17",
     "18",
     "19",
     "20",
     "21",
     "22",
     "23"
    ],
    [
     "24",
     "25",
     "26",
     "27",
     "28",
     "29",
     "30"
    ]
   ],
   "¿Cuánto es el monto a pagar al trabajador por concepto de vacaciones proporcionales?"
  ]
 },
 "ECEP 2020 · P26": {
  "blocks": [
   "Observe los siguientes datos asociados al último mes de trabajo de un trabajador y a su contrato laboral, al que se puso término:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha inicio de contrato",
     "01-04-2016"
    ],
    [
     "Fecha término de contrato",
     "18-06-2018"
    ],
    [
     "Días de vacaciones tomados",
     "20"
    ],
    [
     "Saldo de días pendientes de vacaciones",
     "13"
    ],
    [
     "Sueldo base",
     "$345 124"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Bono locomoción",
     "$12 000"
    ]
   ],
   "Considerando los datos anteriores, ¿qué monto corresponde pagar por días pendientes de vacaciones?"
  ]
 },
 "ECEP 2020 · P27": {
  "blocks": [
   "Lea la siguiente información sobre un trabajador con contrato indefinido:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha de ingreso",
     "04/05/2016"
    ],
    [
     "Cargo",
     "Ingeniero"
    ],
    [
     "Cargas",
     "2"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "AFP",
     "11,27 %"
    ],
    [
     "Isapre",
     "6,08 UF"
    ],
    [
     "Horas extras",
     "5"
    ],
    [
     "Descripción monto sueldo base",
     "$1 957 012"
    ],
    [
     "Bono",
     "$300 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Horas extras",
     "$76 106"
    ],
    [
     "Colación",
     "$100 000"
    ],
    [
     "Movilización",
     "$40 000"
    ],
    [
     "Cotización AFP",
     "$246 908"
    ],
    [
     "APV régimen B",
     "$60 000"
    ],
    [
     "Cotización isapre",
     "$171 658"
    ],
    [
     "Seguro cesantía 0,6 %",
     "$14 714"
    ],
    [
     "Anticipo bono",
     "$150 000"
    ]
   ],
   "Monto de Cálculo del Impuesto Único de Segunda Categoría (ABRIL 2019)",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja"
    ],
    [
     "$-",
     "$652 765,50",
     "Exento",
     "$-"
    ],
    [
     "$652 765,51",
     "$1 450 590,00",
     "0,040",
     "$26 110,62"
    ],
    [
     "$1 450 590,01",
     "$2 417 650,00",
     "0,080",
     "$84 134,22"
    ],
    [
     "$2 417 650,01",
     "$3 384 710,00",
     "0,135",
     "$217 104,97"
    ],
    [
     "$3 384 710,01",
     "$4 351 770,00",
     "0,230",
     "$538 652,42"
    ],
    [
     "$4 351 770,01",
     "$5 802 360,00",
     "0,304",
     "$860 683,40"
    ],
    [
     "$5 802 360,01",
     "Y más",
     "0,350",
     "$1 127 591,96"
    ]
   ],
   "Valor UTM: $48 353 Valor UF: $27 662,17",
   "Considerando los datos anteriores, ¿cuál es el monto del impuesto único que se aplica a la renta del trabajador para el mes de abril de 2019?"
  ],
  "steps": [
   "Los imponibles suman $2.452.264.",
   "Resta AFP, APV B, salud y cesantía para obtener $1.958.984.",
   "Aplica 0,08 y resta $84.134,22.",
   "El resultado es $72.584,50, compatible con la clave al truncar.",
   "El anticipo no rebaja la base."
  ]
 },
 "ECEP 2020 · P28": {
  "blocks": [
   "Considere la siguiente información de un trabajador que cuenta con contrato indefinido al mes de mayo de 2019:",
   [
    [
     "HABERES",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$1 698 000"
    ],
    [
     "Bono",
     "$255 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Horas extras",
     "$132 067"
    ],
    [
     "Colación",
     "$100 000"
    ],
    [
     "Movilización",
     "$60 000"
    ],
    [
     "Viático",
     "$90 000"
    ],
    [
     "APV régimen B",
     "$100 000"
    ],
    [
     "AFP",
     "11,44 %"
    ],
    [
     "Isapre",
     "7,1 UF"
    ],
    [
     "Valor UTM",
     "$48 595"
    ],
    [
     "UF",
     "$27 762,55"
    ],
    [
     "Seguro de cesantía",
     "0,6 %"
    ]
   ],
   "Monto de Cálculo del Impuesto Único de Segunda Categoría (MAYO 2019)",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja",
     "Tasa máx."
    ],
    [
     "—",
     "$656.033",
     "Exento",
     "—",
     "Exento"
    ],
    [
     "$656 034",
     "$1 457 850",
     "0,04",
     "$26 241",
     "2,20 %"
    ],
    [
     "$1 457 851",
     "$2 429 750",
     "0,08",
     "$84 555",
     "4,52 %"
    ],
    [
     "$2 429 751",
     "$3 401 650",
     "0,14",
     "$218 192",
     "7,09 %"
    ],
    [
     "$3 401 651",
     "$4 373 550",
     "0,23",
     "$541 348",
     "10,62 %"
    ],
    [
     "$4 373 551",
     "$5 831 400",
     "0,30",
     "$864 991",
     "15,57 %"
    ],
    [
     "$5 831 401",
     "Y más",
     "0,35",
     "$1 133 235",
     "Más de 15,57 %"
    ]
   ],
   "¿Cuál es el monto del impuesto único para este trabajador?"
  ],
  "steps": [
   "La clave usa $2.204.213 imponibles, AFP sobre 79,2 UF, salud deducible al 7 %, cesantía al 0,6 % y APV de $100.000.",
   "La base queda cerca de $1.685.151.",
   "Multiplica por 0,08 y resta $84.555 para obtener unos $50.257."
  ]
 },
 "ECEP 2020 · P29": {
  "blocks": [
   "Lea los siguientes datos que se utilizarán para calcular el sueldo de un trabajador con contrato indefinido, con base de 30 días:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$1 200 000"
    ],
    [
     "Gratificaciones",
     "Mensuales · ingreso mínimo $301.000"
    ],
    [
     "Horas extras trabajadas, pagadas al 50 %",
     "10,5"
    ],
    [
     "Total inasistencias",
     "1 día, atraso 30 minutos"
    ],
    [
     "Asignación de locomoción",
     "$20 000"
    ],
    [
     "Colación",
     "$30 000"
    ],
    [
     "AFP",
     "11,44 %"
    ],
    [
     "Salud",
     "7%"
    ],
    [
     "Descuento por ahorro mensual en APV",
     "$50 000"
    ]
   ],
   "Monto de Cálculo del Impuesto Único de Segunda Categoría",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja",
     "Tasa máx."
    ],
    [
     "—",
     "$675.283,50",
     "Exento",
     "—",
     "Exento"
    ],
    [
     "$675 283,51",
     "$1 500 630,00",
     "0,04",
     "$27 011,34",
     "2,20 %"
    ],
    [
     "$1 500 630,01",
     "$2 501 050,00",
     "0,08",
     "$87 036,54",
     "4,52 %"
    ]
   ],
   "Según la normativa laboral vigente, ¿cuál es el monto de impuesto único que debe pagar este trabajador?"
  ],
  "steps": [
   "La clave supone APV deducible.",
   "Sin esa rebaja el distractor es $17.736.",
   "Descontar $50.000 de base en el tramo del 4 % reduce el impuesto en $2.000, hasta $15.736.",
   "La transcripción no precisa régimen de APV ni jornada para reproducir todo el cálculo."
  ]
 },
 "ECEP 2020 · P30": {
  "blocks": [
   "Observe la siguiente información del contrato indefinido de la gerente del área de estudios de una empresa:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$3 200 000"
    ],
    [
     "Bono movilización",
     "$105 000"
    ],
    [
     "Bono colación",
     "$90 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Viático",
     "$45 000"
    ]
   ],
   "Considerar los siguientes datos:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo mínimo año 2018",
     "$276 000"
    ],
    [
     "AFP",
     "11,44 %"
    ],
    [
     "Valor UF",
     "$27 560,77"
    ],
    [
     "Isapre",
     "7%"
    ],
    [
     "Seguro cesantía",
     "0,6 %"
    ]
   ],
   "Tope imponible: 78,3 UF Tope seguro cesantía: 117,5 UF De acuerdo con los datos presentados, ¿cuánto es el monto total de los descuentos legales de la gerente del área de estudios?"
  ],
  "steps": [
   "El imponible supera ambos límites.",
   "Calcula $27.560,77 × [78,3 × (0,1144 + 0,07) + 117,5 × 0,006] ≈ $417.367.",
   "La clave considera aquí los descuentos previsionales."
  ]
 },
 "ECEP 2020 · P31": {
  "blocks": [
   "Lea la siguiente liquidación de sueldo:",
   [
    [
     "DESCRIPCIÓN",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$975 800"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "Jornada semanal",
     "38"
    ],
    [
     "Horas extras al 50 %",
     "10"
    ],
    [
     "Aguinaldo",
     "$62 000"
    ],
    [
     "Gratificación",
     "Legal mensual"
    ],
    [
     "Bono temporada",
     "$80 000"
    ],
    [
     "Movilización",
     "$60 000"
    ],
    [
     "Asig. pérdida de caja",
     "$50 000"
    ],
    [
     "AFP",
     "11,45 %"
    ],
    [
     "Salud",
     "7%"
    ],
    [
     "UF plan",
     "4 UF"
    ],
    [
     "Valor UF",
     "$23 129,3"
    ],
    [
     "Fecha contrato",
     "13-11-2008"
    ],
    [
     "Tipo contrato",
     "Indefinido"
    ],
    [
     "Crédito CCAF",
     "$54 000"
    ],
    [
     "Crédito empresa",
     "$25 000"
    ]
   ],
   "¿Qué valor corresponde a los descuentos por pagos de leyes sociales?"
  ],
  "steps": [
   "Suma únicamente cotizaciones previsionales y de salud que correspondan.",
   "Incluir el crédito de empresa agregaría $25.000 y el de caja $54.000.",
   "Ambos son deudas personales.",
   "La transcripción omite el monto de gratificación necesario para reproducir la base exacta."
  ]
 },
 "ECEP 2020 · P32": {
  "blocks": [
   "Una empresa cuenta con los siguientes datos asociados a la remuneración de un trabajador:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$1 870 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Bono por producción",
     "$76 000"
    ],
    [
     "Bono colación",
     "$95 000"
    ],
    [
     "Bono locomoción",
     "$110 000"
    ],
    [
     "Total",
     "$2 260 250"
    ],
    [
     "Monto AFP calculado por la empresa",
     "$222 622"
    ]
   ],
   "El encargado del área de RRHH tiene dudas respecto a si el monto calculado para AFP es el correcto. Considerar:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo mínimo",
     "$276 000"
    ],
    [
     "AFP",
     "11,44 %"
    ],
    [
     "Valor UF",
     "$27 160,77"
    ]
   ],
   "Considerando los datos entregados, ¿cuánto es el monto a pagar por concepto de AFP para el trabajador?"
  ],
  "steps": [
   "La base es $1.870.000 + $109.250 + $76.000 = $2.055.250.",
   "Al multiplicar por 0,1144 obtienes $235.120,60.",
   "El bono de producción sí cuenta y los reembolsos se excluyen."
  ]
 },
 "ECEP 2020 · P34": {
  "blocks": [
   "En una empresa se comprobó que un trabajador había efectuado acoso laboral, conducta que en el reglamento interno es sancionada con el despido, aludiendo a la causal indicada en el Art. 160 del Código del Trabajo.",
   "Se cuenta con la siguiente información del trabajador: Fecha de ingreso: 1 de marzo de 2014. Fecha de despido: 31 de octubre de 2017.",
   "Liquidación correspondiente al pago del último sueldo:",
   "LIQUIDACIÓN DE REMUNERACIONES PERIODO: SEPTIEMBRE 2017 NOMBRE: xxxx xxxx CARGO: Coordinador RUT: XX.XXX.XXX-x CONTRATO: Indefinido",
   [
    [
     "Haberes",
     "Monto",
     "Descuentos",
     "Monto"
    ],
    [
     "Sueldo base",
     "$1 200 000",
     "AFP",
     "$137 200"
    ],
    [
     "Gratificación legal",
     "-",
     "Isapre",
     "$96 040"
    ],
    [
     "Horas extra (12 hr)",
     "$112 000",
     "Seguro de cesantía",
     "$8 232"
    ],
    [
     "Aguinaldo Fiestas Patrias",
     "$60 000",
     "Impuesto Único",
     "$19 957"
    ],
    [
     "Asignación locomoción",
     "$30 000",
     "Anticipo",
     "$200 000"
    ],
    [
     "Asignación colación",
     "$30 000",
     "",
     ""
    ],
    [
     "TOTAL HABERES",
     "$1 432 000",
     "TOTAL DESCUENTOS",
     "$461 429"
    ],
    [
     "HABERES IMPONIBLES",
     "$1 372 000",
     "BASE TRIBUTABLE",
     "$1 130 528"
    ]
   ],
   [
    [
     "TOTAL HABERES",
     "DESCUENTOS LEGALES",
     "OTROS DESCUENTOS",
     "SUELDO LÍQUIDO"
    ],
    [
     "$1 432 000",
     "$261 429",
     "$200 000",
     "$970 571"
    ]
   ],
   "Cálculo IUT",
   [
    [
     "Mes",
     "Factor",
     "Descuento"
    ],
    [
     "Octubre",
     "0,04",
     "$25 264,44"
    ],
    [
     "Noviembre",
     "0,04",
     "$25 038,72"
    ]
   ],
   "La empresa paga las gratificaciones legales en forma anual, y ya había anticipado una parte de ellas, pero que ha decidido no descontar del finiquito.",
   "De acuerdo con el Código del Trabajo y la Ley de la Renta, ¿qué monto corresponde al pago del finiquito de este trabajador? Considere factor de cálculo: 1,75"
  ]
 },
 "ECEP 2020 · P35": {
  "blocks": [
   "Una organización desvincula a un trabajador por la causal necesidades de la empresa, notificándole con 30 días de anticipación. El Departamento de Remuneraciones debe calcular su finiquito, considerando el saldo de vacaciones no tomadas y calculando en base a días corridos. Para ello, cuenta con los siguientes datos:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha ingreso",
     "06-03-2017"
    ],
    [
     "Fecha retiro",
     "13-06-2019"
    ],
    [
     "Antigüedad",
     "2,30"
    ],
    [
     "Valor UF",
     "$27 662,17"
    ],
    [
     "Causal",
     "Necesidades de la empresa (con aviso de 30 días)"
    ]
   ],
   "Base indemnización",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$1 781 591"
    ],
    [
     "Gratificación",
     "$0"
    ],
    [
     "Bono colación",
     "$2 706 057"
    ]
   ],
   "Base vacaciones",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Saldo año anterior",
     "12,083 días"
    ],
    [
     "Días corridos",
     "18,083 días"
    ]
   ],
   "Descuentos",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Aporte AFC empleador",
     "$1 146 628"
    ]
   ],
   "Considerando los antecedentes presentados, ¿cuánto es el monto del finiquito líquido a pagar al trabajador?"
  ],
  "steps": [
   "Hay dos años indemnizables y aviso oportuno.",
   "La clave aplica el tope de 90 UF por año, suma el feriado sobre la base mensual del caso y resta AFC.",
   "2 × 90 × $27.662,17 + $2.705.054 − $1.146.628 ≈ $6.537.617.",
   "Los días impresos están redondeados."
  ]
 },
 "ECEP 2020 · P43": {
  "blocks": [
   "Una empresa de primera categoría quiere certificar las competencias de un grupo de trabajadores que no han podido realizar estudios técnicos. Para esto, ha solicitado los servicios de un centro al que pagará usando la franquicia tributaria, además de utilizar sus propios recursos, acorde con la siguiente información:",
   [
    [
     "Área de la empresa",
     "Cantidad de trabajadores",
     "Remuneración individual mensual"
    ],
    [
     "I",
     "30",
     "15 UTM"
    ],
    [
     "II",
     "25",
     "9 UTM"
    ],
    [
     "III",
     "63",
     "24 UTM"
    ],
    [
     "IV",
     "20",
     "32 UTM"
    ]
   ],
   "Considerando la normativa vigente, ¿para cuál área de la empresa se debe pagar, usando sus recursos, el 10 % de la certificación?"
  ]
 },
 "ECEP 2019 · P3": {
  "blocks": [
   "Una empresa realiza cada seis meses mantenimiento a su maquinaria, con el objetivo de preservar la vida útil de la misma. Para el presente proceso, que debe realizarse máximo en un mes, lo primero que se hizo fue un análisis de la situación actual para la planificación, concluyendo lo siguiente:",
   [
    [
     "Actividad",
     "Observaciones",
     "Recursos"
    ],
    [
     "Mitigación de riesgos",
     "Reunión con el equipo establecido.",
     "Planilla FODA e informe del proceso anterior."
    ],
    [
     "Selección del equipo",
     "Ingenieros de la empresa y dos mecánicos externos confirmados. Un mecánico no puede participar.",
     "Dos ingenieros eléctricos y tres mecánicos."
    ],
    [
     "Preparación del proceso",
     "Se mantienen los turnos del año pasado. Hay ficha de trabajo, capacitación actualizada y máquinas listas.",
     "Revisión del plan de mantenimiento, estructura de trabajo, capacitación y dos máquinas X."
    ]
   ],
   "Considerando los resultados del análisis, ¿qué instrumento sería el más apropiado para organizar las tareas y coordinar el trabajo de cada persona involucrada?"
  ]
 },
 "ECEP 2019 · P17": {
  "blocks": [
   "El contador de una empresa de transporte de carga necesita calcular la liquidación de remuneraciones de un chofer que conduce largas distancias en un camión, quien frecuentemente debe pernoctar fuera de su domicilio. Para ello se cuenta con la siguiente información:",
   [
    [
     "HABERES",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$720 000"
    ],
    [
     "Viático",
     "$35 000"
    ],
    [
     "Locomoción",
     "$28 000"
    ],
    [
     "Colación",
     "$40 000"
    ],
    [
     "Bono por vuelta",
     "$120 000"
    ],
    [
     "Reembolso gastos",
     "$15 800"
    ],
    [
     "Gratificación",
     "$120 000"
    ],
    [
     "Horas extras (2)",
     "$11 200"
    ]
   ],
   "Considerando la información anterior, ¿cuánto es el monto imponible de la liquidación del chofer?"
  ],
  "steps": [
   "Suma $720.000 de sueldo, $120.000 de bono, $120.000 de gratificación y $11.200 de horas extra.",
   "El resultado es $971.200.",
   "Los reembolsos y las compensaciones razonables de gastos quedan fuera."
  ]
 },
 "ECEP 2019 · P18": {
  "blocks": [
   "Una empresa que tiene una gran carga de trabajo a partir de marzo de cada año promueve que todos sus trabajadores tomen sus vacaciones durante los meses de enero y febrero. Un trabajador administrativo que fue contratado el 1◦ de marzo de 2016, pactó iniciar sus vacaciones el 1◦ de febrero de 2017. Se cuenta con la siguiente información laboral del trabajador administrativo:",
   [
    [
     "Concepto",
     "Dato"
    ],
    [
     "Tipo de contrato",
     "Indefinido"
    ],
    [
     "Inicio contrato",
     "1/03/2016"
    ],
    [
     "Sueldo base",
     "$700 000"
    ],
    [
     "Pago gratificaciones",
     "$126 505"
    ],
    [
     "Asignación mensual locomoción",
     "$30 000"
    ],
    [
     "Asignación mensual colación",
     "$30 000"
    ],
    [
     "Anticipo",
     "$100 000"
    ],
    [
     "Horas semanales",
     "45"
    ],
    [
     "Jornada de trabajo",
     "Lunes a viernes"
    ],
    [
     "Inicio feriado legal",
     "1/02/2017"
    ],
    [
     "Bono vacaciones",
     "$50 000"
    ],
    [
     "AFP",
     "$142 775"
    ],
    [
     "Seguro de cesantía",
     "$7 954"
    ],
    [
     "FONASA",
     "$92 797"
    ]
   ],
   "De acuerdo con los datos entregados, ¿cuál es el monto de la base tributable en la liquidación correspondiente al mes de febrero? Considere factor 1,75 para el cálculo del pago de vacaciones."
  ]
 },
 "ECEP 2019 · P19": {
  "blocks": [
   "Una empresa requiere realizar el cálculo de la liquidación de remuneraciones de un trabajador. Para ello, cuenta con la siguiente información: HABERES",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$380 000"
    ],
    [
     "Viático",
     "$38 000"
    ],
    [
     "Locomoción",
     "$40 000"
    ],
    [
     "Colación",
     "$70 000"
    ],
    [
     "Bono por vuelta",
     "$150 000"
    ],
    [
     "Reembolso gastos",
     "$15 800"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Horas extras (8)",
     "$23 644"
    ],
    [
     "Comisiones",
     "$105 400"
    ],
    [
     "Bono por meta",
     "$90 000"
    ],
    [
     "Bono producción",
     "$35 000"
    ],
    [
     "Bono puntualidad",
     "$21 300"
    ]
   ],
   "Considerando la información anterior, ¿cuál es el monto imponible?"
  ],
  "steps": [
   "Incluye sueldo, bonos por vuelta, meta, producción y puntualidad, gratificación, horas extra y comisiones.",
   "$380.000 + $150.000 + $90.000 + $35.000 + $21.300 + $119.146 + $23.644 + $105.400 = $924.490."
  ]
 },
 "ECEP 2019 · P20": {
  "blocks": [
   "Se cuenta con los siguientes antecedentes respecto de un trabajador: HABERES",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$810 000"
    ],
    [
     "Asignación locomoción",
     "$50 000"
    ],
    [
     "Asignación colación",
     "$80 000"
    ],
    [
     "Bono por meta venta",
     "$150 000"
    ],
    [
     "Reembolso gastos salida a terreno",
     "$21 500"
    ],
    [
     "Viático",
     "$43 000"
    ],
    [
     "Gratificación",
     "$120 000"
    ],
    [
     "Horas extras (2)",
     "$44 100"
    ],
    [
     "Asignación pérdida de caja",
     "$8 100"
    ],
    [
     "Total",
     "$1 326 700"
    ]
   ],
   "Considerando la información presentada, ¿cuál es el monto de la base no imponible en la liquidación anterior?"
  ],
  "steps": [
   "Locomoción, colación, reembolso, viático y pérdida de caja suman $50.000 + $80.000 + $21.500 + $43.000 + $8.100 = $202.600.",
   "El bono por meta sí retribuye el trabajo."
  ]
 },
 "ECEP 2019 · P22": {
  "blocks": [
   "Observe los siguientes datos de un trabajador de funciones de estafeta-chofer:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "UF (30/04/2019)",
     "$27 662,17"
    ],
    [
     "Días trabajados",
     "30"
    ]
   ],
   "AFP/Caja",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Descuento",
     "11,44 %"
    ]
   ],
   "Inst. de salud",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Pactado",
     "3,17 UF"
    ],
    [
     "N.º horas extras al 50 %",
     "5"
    ],
    [
     "Seguro de cesantía",
     "0,6 %"
    ]
   ],
   "Datos asociados al trabajador:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$822 512"
    ],
    [
     "Horas extras",
     "$31 987"
    ],
    [
     "Asignación movilización",
     "$742"
    ],
    [
     "Asignación colación",
     "$607"
    ],
    [
     "Asignación pérdida caja",
     "$4 721"
    ]
   ],
   "Considerando los datos entregados, ¿cuál es el monto total correspondiente a las imposiciones?"
  ],
  "steps": [
   "Sueldo más horas extras dan $854.499.",
   "Calcula AFP y cesantía sobre esa base y convierte el plan de salud a pesos.",
   "$854.499 × 0,1204 + 3,17 × $27.662,17 ≈ $190.571."
  ]
 },
 "ECEP 2019 · P23": {
  "blocks": [
   "Un gerente de operaciones de una empresa manufacturera posee los siguientes antecedentes en su liquidación de remuneraciones:",
   [
    [
     "HABERES",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$2 350 000"
    ],
    [
     "Gratificación",
     "$300 000"
    ],
    [
     "Bono por metas",
     "$650 000"
    ],
    [
     "Bono colación",
     "$150 000"
    ],
    [
     "Bono de locomoción",
     "$110 000"
    ],
    [
     "Total",
     "$3 560 000"
    ]
   ],
   "Considerar:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo mínimo",
     "$301 000"
    ],
    [
     "AFP",
     "11,45 %"
    ],
    [
     "Isapre",
     "7,3 UF"
    ],
    [
     "Valor UF (30-04-2019)",
     "$27 662,17"
    ]
   ],
   "TOPES",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Afiliados AFP",
     "79,2 UF"
    ],
    [
     "Afiliados IPS",
     "60 UF"
    ],
    [
     "Seguro de cesantía",
     "118,9 UF"
    ]
   ],
   "Basándose en los datos entregados, ¿cuánto es el monto del valor del seguro de cesantía que le corresponde al trabajador?"
  ],
  "steps": [
   "El imponible de $3.300.000 supera por poco el tope.",
   "Aplica el 0,6 % a 118,9 × $27.662,17.",
   "Resultan $19.734.",
   "Usar el imponible sin tope daría $19.800."
  ]
 },
 "ECEP 2019 · P24": {
  "blocks": [
   "Una empresa paga por concepto de remuneraciones a un trabajador con contrato indefinido, los siguientes montos:",
   [
    [
     "HABERES",
     "MONTO"
    ],
    [
     "Sueldo base",
     "$825 213"
    ],
    [
     "Gratificación",
     "$98 958"
    ],
    [
     "Movilizacion",
     "$50 000"
    ],
    [
     "Colación",
     "$65 000"
    ],
    [
     "Total",
     "$1 063 958"
    ]
   ],
   "Durante el último mes dicho trabajador realizó 14 horas extras, que fueron pagadas al 50 %. La empresa tiene como política incluir la gratificación en el pago de las horas extras. Considerando los haberes indicados en la tabla anterior, ¿qué monto corresponde pagar por las horas extras?"
  ],
  "steps": [
   "La política incluye gratificación, así que la base es $924.171.",
   "Con la jornada histórica de 45 horas, $924.171 ÷ 30 × 7 ÷ 45 × 1,5 × 14 ≈ $100.632.",
   "El factor cambia si cambia la jornada."
  ]
 },
 "ECEP 2019 · P26": {
  "blocks": [
   "Una empresa ha decidido desvincular a un trabajador por la causal necesidades de la empresa, sin darle aviso previo. Para ello, se debe realizar la valorización de los días de feriado proporcional, considerando los siguientes antecedentes:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha de ingreso",
     "06-03-2017"
    ],
    [
     "Fecha de retiro",
     "13-05-2019"
    ],
    [
     "Antigüedad",
     "2,22"
    ]
   ],
   [
    [
     "Base Indemnización",
     "Febrero 2019",
     "Marzo 2019",
     "Abril 2019"
    ],
    [
     "Sueldo base",
     "$1 785 620",
     "$1 781 704",
     "$1 781 535"
    ],
    [
     "Gratificación",
     "—",
     "—",
     "—"
    ],
    [
     "Bono",
     "$465 201",
     "$2 394 909",
     "$4 624 612"
    ]
   ],
   [
    [
     "Feriado",
     "Tomados",
     "Devengados"
    ],
    [
     "Saldo 2018",
     "—",
     "12,29"
    ],
    [
     "Enero",
     "0",
     "1,25"
    ],
    [
     "Febrero",
     "−5",
     "1,25"
    ],
    [
     "Marzo",
     "0",
     "1,25"
    ],
    [
     "Abril",
     "0",
     "1,25"
    ],
    [
     "Mayo",
     "−2",
     "0,54"
    ]
   ],
   "Mayo de 2019",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "1",
     "2",
     "3",
     "4",
     "5"
    ],
    [
     "6",
     "7",
     "8",
     "9",
     "10",
     "11",
     "12"
    ],
    [
     "13",
     "14",
     "15",
     "16",
     "17",
     "18",
     "19"
    ],
    [
     "20",
     "21",
     "22",
     "23",
     "24",
     "25",
     "26"
    ],
    [
     "27",
     "28",
     "29",
     "30",
     "31",
     "",
     ""
    ]
   ],
   "Considerando días corridos, ¿cuál es el monto a pagar asociado al feriado proporcional del trabajador?"
  ]
 },
 "ECEP 2019 · P27": {
  "blocks": [
   "Observe la siguiente información sobre el contrato de un trabajador:",
   [
    [
     "Concepto",
     "Dato"
    ],
    [
     "Sueldo base",
     "$460 000"
    ],
    [
     "Pago gratificaciones",
     "$115 000"
    ],
    [
     "Horas extras",
     "$31 306"
    ],
    [
     "Asignación mensual locomoción",
     "$20 000"
    ],
    [
     "Asignación mensual colación",
     "$30 000"
    ],
    [
     "Asignación familiar",
     "$4 208"
    ],
    [
     "Tipo de contrato",
     "indefinido"
    ],
    [
     "Horas semanales",
     "45"
    ],
    [
     "AFP",
     "10,77 %"
    ],
    [
     "Isapre",
     "7%"
    ],
    [
     "Seguro de cesantía",
     "0,6 %"
    ]
   ],
   "De acuerdo con la normativa vigente, ¿qué monto corresponde a los descuentos previsionales de este trabajador?"
  ],
  "steps": [
   "La base es $460.000 + $115.000 + $31.306 = $606.306.",
   "Aplica 10,77 % + 7 % + 0,6 % = 18,37 %.",
   "Obtienes $111.378 al redondear."
  ]
 },
 "ECEP 2019 · P30": {
  "blocks": [
   "Una empresa requiere calcular el pago de los días de vacaciones que le corresponden a un trabajador que lleva 9 meses con contrato indefinido, para lo cual se cuenta con la siguiente información:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$950 000"
    ],
    [
     "Bono producción",
     "$85 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Colación",
     "$75 200"
    ],
    [
     "Asignación por herramientas",
     "$15 200"
    ],
    [
     "Locomoción",
     "$57 000"
    ],
    [
     "Viático",
     "$36 600"
    ]
   ],
   "¿Cuánto es el monto asociado a las vacaciones proporcionales que se debe pagar al trabajador? Considere factor 1,75 para el cálculo del pago de vacaciones."
  ]
 },
 "ECEP 2019 · P33": {
  "blocks": [
   "Un trabajador presenta los siguientes datos en el área de recursos humanos:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Cargo",
     "Técnico Instalador"
    ],
    [
     "Fecha contrato",
     "18/11/2015"
    ]
   ],
   "indefinido",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Remuneración fija",
     "$457 022"
    ]
   ],
   "Sueldo base",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Días corridos a pagar",
     "5 días"
    ],
    [
     "Fecha de desvinculación",
     "18/06/2018"
    ]
   ],
   "Se dio aviso al trabajador con 30 días de anticipación sobre su desvinculación, quien prestó servicio a la empresa durante 2 años. Si se decide desvincular al trabajador por necesidades de la empresa, ¿cuánto es el monto a pagar como finiquito al trabajador?"
  ],
  "steps": [
   "Las fechas abarcan 2 años y 7 meses, que cuentan como 3 años indemnizables.",
   "Hay aviso oportuno.",
   "Tres sueldos más cinco días dan $1.447.236.",
   "La clave de $1.774.986 deja una diferencia de unos $327.750 sin desglose en la transcripción.",
   "No memorices esa diferencia como regla."
  ]
 },
 "Forma 2024 · P18": {
  "blocks": [
   "Durante una clase de cálculo de remuneraciones, una docente solicita a sus estudiantes que realicen un ejercicio en el que deben calcular el pago del finiquito de un trabajador que fue desvinculado según el art. 161 del Código del Trabajo. Un estudiante presenta el siguiente resultado:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Indemnización por años de servicio",
     "$5.369.712"
    ],
    [
     "Mes de aviso",
     "$894.952"
    ],
    [
     "Aporte de la AFC",
     "$0"
    ],
    [
     "Total a pagar",
     "$6.264.664"
    ]
   ],
   "Considerando el resultado entregado, ¿cuál de las siguientes indicaciones de la docente permite al estudiante comprender con mayor precisión el aporte de la AFC en el finiquito del trabajador?"
  ]
 },
 "Forma 2024 · P24": {
  "blocks": [
   "Una empresa del área ventas minoristas cuenta con los siguientes resultados (cifras en M$):",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Ventas totales",
     "30.000"
    ],
    [
     "Devolución sobre ventas",
     "(500)"
    ],
    [
     "Descuentos sobre ventas",
     "(250)"
    ],
    [
     "Costo de ventas",
     "(12.500)"
    ],
    [
     "Gastos de operación",
     "(3.000)"
    ],
    [
     "Gastos financieros",
     "(5.600)"
    ],
    [
     "Impuestos",
     "(1.300)"
    ]
   ],
   "De acuerdo con los datos anteriores, ¿cuánto es el valor de la utilidad neta para un estado de resultados?"
  ],
  "steps": [
   "En miles de pesos, las ventas netas son 30.000 − 500 − 250 = 29.250.",
   "Resta 12.500 de costo, 3.000 de operación y 5.600 financieros para llegar a 8.150 antes de impuestos.",
   "Al restar 1.300 quedan 6.850."
  ]
 },
 "Forma 2024 · P29": {
  "blocks": [
   "Una empresa que se dedica a la importación y venta de bebidas alcohólicas ubicada en Santiago, acaba de importar aguas minerales, vinos, champaña, sidra, cervezas, piscos, whisky, entre otros productos. La siguiente tabla presenta los impuestos adicionales, según producto:",
   [
    [
     "Producto o tributo",
     "Tasa"
    ],
    [
     "Aguas minerales, bebidas artificiales y jarabes",
     "10 %"
    ],
    [
     "Vinos, champaña, sidra y cervezas",
     "20,50 %"
    ],
    [
     "Licores, piscos, whisky, aguardientes y destilados, incluidos vinos licorosos o aromatizados similares al vermouth",
     "31,50 %"
    ],
    [
     "Derecho ad valorem",
     "6 %"
    ],
    [
     "IVA",
     "19 %"
    ]
   ],
   [
    [
     "PRODUCTO",
     "Valor CIF US$"
    ],
    [
     "Importación de whisky",
     "3.000"
    ],
    [
     "Importación de aguas minerales",
     "1.350"
    ],
    [
     "Importación de cervezas",
     "2.000"
    ]
   ],
   "De acuerdo con los datos anteriores, ¿cuánto es el total de impuestos a pagar en US$, por la importación de whisky, cervezas y aguas minerales?"
  ],
  "steps": [
   "El CIF total es US$6.350.",
   "El arancel de 6 % da US$381 y el IVA de 19 % sobre US$6.731 da US$1.278,89.",
   "Adicionales sobre cada CIF aumentado en 6 % dan US$1.001,70, US$143,10 y US$434,60.",
   "Total de tributos, US$3.239,29."
  ]
 },
 "ECEP 2018 · P21": {
  "blocks": [
   "Observe la siguiente información de la remuneración de una trabajadora con contrato indefinido:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$729 270"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Bono proyecto",
     "$187 000"
    ]
   ],
   "Consideraciones adicionales:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo mínimo",
     "$ 276 000"
    ],
    [
     "AFP",
     "11,45 %"
    ],
    [
     "Fonasa",
     "7%"
    ],
    [
     "Seguro de cesantía",
     "0,6 %"
    ]
   ],
   "Considerando la información anterior, ¿cuánto es el monto total de sueldo líquido a pagar a la trabajadora?"
  ],
  "steps": [
   "Suma $729.270 + $109.250 + $187.000 = $1.025.520.",
   "Los descuentos indicados suman 19,05 %.",
   "Queda $1.025.520 × 0,8095 ≈ $830.158.",
   "La clave utiliza solo los descuentos entregados."
  ]
 },
 "ECEP 2018 · P22": {
  "blocks": [
   "Observe la siguiente información de la liquidación de sueldos de una trabajadora con contrato indefinido:",
   [
    [
     "Detalle",
     "Monto"
    ],
    [
     "Bono de movilización",
     "$50 000"
    ],
    [
     "Bono de ventas",
     "$80 000"
    ],
    [
     "Viático",
     "$45 000"
    ],
    [
     "Sueldo base",
     "$850 000"
    ],
    [
     "Colación",
     "$60 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ]
   ],
   "Considerando los datos que corresponden a haberes, ¿cuál es el total de la remuneración imponible de la trabajadora?"
  ],
  "steps": [
   "Sueldo, bono de ventas y gratificación suman $850.000 + $80.000 + $109.250 = $1.039.250.",
   "La movilización, colación y viático razonables compensan gastos."
  ]
 },
 "ECEP 2018 · P23": {
  "blocks": [
   "Observe la siguiente información de la remuneración de un trabajador:",
   [
    [
     "Detalle",
     "Monto"
    ],
    [
     "Sueldo base",
     "$850 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Movilización",
     "$60 000"
    ],
    [
     "Colación",
     "$75 500"
    ],
    [
     "Total Haberes",
     "$1 094 750"
    ]
   ],
   "Considerar para:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "AFP",
     "11,44 %"
    ]
   ],
   "De acuerdo con la información anterior, ¿qué monto corresponde pagar a la AFP?"
  ],
  "steps": [
   "Resta colación y movilización del total.",
   "La base de $959.250 multiplicada por 11,44 % da $109.738,20.",
   "Usar solo el sueldo dejaría fuera la gratificación."
  ]
 },
 "ECEP 2018 · P25": {
  "blocks": [
   "La liquidación de sueldo de un trabajador con contrato indefinido contiene la siguiente información:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Total Remuneración Imponible",
     "$948 958"
    ]
   ],
   "Información adicional:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Tasa AFP",
     "11,48 %"
    ],
    [
     "Tasa SIS",
     "1,41 %"
    ],
    [
     "Seguro de cesantía",
     "0,6 %"
    ]
   ],
   "Considerando los antecedentes presentados, ¿cuál es el monto por concepto de descuentos? No incluya los descuentos por FONASA."
  ],
  "steps": [
   "La AFP y la cesantía suman 11,48 % + 0,6 % = 12,08 %.",
   "$948.958 × 0,1208 ≈ $114.634.",
   "En este caso el SIS es de cargo del empleador y se pidió excluir Fonasa."
  ]
 },
 "ECEP 2018 · P28": {
  "blocks": [
   "Se cuenta con la siguiente información asociada a un trabajador que se desempeña vendiendo proyectos de la empresa en regiones:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$345 124"
    ],
    [
     "Viático",
     "$68 125"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Horas extras",
     "$26 843"
    ],
    [
     "Bono incentivo proyecto",
     "$40 000"
    ],
    [
     "Bono colación",
     "$90 000"
    ],
    [
     "Asignación familiar",
     "$35 000"
    ]
   ],
   "Considere que los bonos están especificados en su contrato de trabajo. A partir de la información anterior, ¿cuál es el monto de ingresos no imponibles del trabajador?"
  ]
 },
 "ECEP 2018 · P29": {
  "blocks": [
   "Un trabajador presenta un reclamo en el Departamento de Recursos Humanos por detectar un error en su planilla de remuneraciones, la que se presenta a continuación:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$750 000"
    ],
    [
     "Gratificación",
     "$109 250"
    ],
    [
     "Movilización",
     "$35 000"
    ],
    [
     "Colación",
     "$85 000"
    ],
    [
     "Asignación familiar",
     "$38 000"
    ],
    [
     "Total Haberes",
     "$ 1 017 250"
    ],
    [
     "Total Líquido a pagar",
     "$834 711"
    ]
   ],
   "Considerar para leyes sociales 19,42 % Si se corrige el error de la planilla, ¿qué monto corresponde pagar al trabajador?"
  ],
  "steps": [
   "Solo sueldo y gratificación integran la base de $859.250.",
   "Resta del total de haberes la cotización correcta.",
   "$1.017.250 − ($859.250 × 0,1942) ≈ $850.384."
  ]
 },
 "ECEP 2018 · P30": {
  "blocks": [
   "En una empresa se cuenta con trabajadores en faena, que laboran con herramientas personales. En el área de personal de dicha empresa requieren realizar el cálculo de la liquidación de remuneraciones de uno de sus trabajadores de la faena, para lo que se cuenta con el siguiente detalle:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Bono producción",
     "$70 000"
    ],
    [
     "Colación",
     "$65 500"
    ],
    [
     "Asignación por herramientas",
     "$15 200"
    ],
    [
     "Sueldo base",
     "$850 000"
    ],
    [
     "Locomoción",
     "$47 000"
    ],
    [
     "Viático",
     "$36 600"
    ]
   ],
   "En base a la información anterior, ¿cuál es el monto no imponible dentro de la liquidación?"
  ],
  "steps": [
   "La asignación por herramientas compensa el uso de bienes propios.",
   "Junto con colación, locomoción y viático suma $15.200 + $65.500 + $47.000 + $36.600 = $164.300."
  ]
 },
 "ECEP 2017 · P23": {
  "blocks": [
   "Una empresa que se dedica al arriendo de galpones recibe el siguiente balance de 2015: EMPRESA DE ARRIENDO DE GALPONES PARA BODEGAS BALANCE GENERAL AL 31 DE DICIEMBRE DE 2015 ACTIVOS Activos corrientes Totales",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Efectivo y Equivalentes A Efecto",
     "27.343.321"
    ],
    [
     "Deudores Comerciales Y Otras Cuentas Por Cobrar, Corrientes",
     "6.724.500"
    ],
    [
     "Activos Corrientes Totales",
     "34.067.821"
    ]
   ],
   "Activos no corrientes",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Propiedades, PLanta y Equipos",
     "267.622.532"
    ],
    [
     "Activos No Corrientes Totales",
     "267.622.532"
    ],
    [
     "TOTAL DE ACTIVOS",
     "301.690.353"
    ]
   ],
   "PATRIMONIO Y PASIVOS PASIVOS Pasivos Corrientes",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Cuentas Comerciales Y Otras Cuentas Por Pagar, Corrientes",
     "4.607.301"
    ],
    [
     "Pasivos corrientes totales",
     "4.607.301"
    ],
    [
     "TOTAL PASIVOS",
     "4.607.301"
    ]
   ],
   "PATRIMONIO",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Capital pagado",
     "250.000.000"
    ],
    [
     "Ganancias (pérdidas) acumuladas",
     "32.622.532"
    ],
    [
     "Resultado del ejercicio",
     "29.460.520"
    ],
    [
     "Retiros",
     "(15.000.000)"
    ],
    [
     "TOTAL PATRIMONIO",
     "297.083.052"
    ],
    [
     "TOTAL PATRIMONIO Y PASIVOS",
     "301.690.353"
    ]
   ],
   "De acuerdo con la información contenida en el Balance, ¿cual es la situación financiera de la empresa?"
  ],
  "steps": [
   "Los activos corrientes son $34.067.821 y las deudas corrientes $4.607.301.",
   "La razón corriente es aproximadamente 7,39.",
   "Incluso el efectivo permite cubrir varias veces esas obligaciones."
  ]
 },
 "ECEP 2017 · P35": {
  "blocks": [
   "La liquidación de sueldo de un trabajador con contrato indefinido señala lo siguiente:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "ítem",
     "Monto"
    ],
    [
     "Sueldo base",
     "$850 000"
    ],
    [
     "Gratificación",
     "$98 958"
    ],
    [
     "Movilización",
     "$50 000"
    ],
    [
     "Colación",
     "$65 000"
    ],
    [
     "Total haberes",
     "$1 063 958"
    ],
    [
     "Monto líquido a pagar",
     "$859 003"
    ]
   ],
   "Se paga por concepto de AFP 12,42 % y un plan de salud de UF 3,5 (Valor UF $25 620). Considerando la información de la liquidación de sueldo, ¿qué monto se debe pagar a la AFP?"
  ],
  "steps": [
   "Suma $850.000 + $98.958 = $948.958.",
   "Multiplica por 0,1242 para obtener unos $117.861.",
   "Ni la colación ni el plan de salud cambian la base de AFP en este ejercicio."
  ]
 },
 "ECEP 2017 · P37": {
  "blocks": [
   "El contador de una empresa detecta un error en el monto a pagar a uno de los trabajadores. La liquidación de sueldo indica lo siguiente:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Item",
     "Monto"
    ],
    [
     "Sueldo base",
     "$850 000"
    ],
    [
     "Gratificación",
     "$98 958"
    ],
    [
     "Movilización",
     "$50 000"
    ],
    [
     "Colación",
     "$65 000"
    ],
    [
     "Total haberes",
     "$1 063 958"
    ],
    [
     "Monto líquido a pagar",
     "$859 003"
    ]
   ],
   "Se paga por concepto de AFP 12,42 % y un monto para el seguro de cesantía de $6 384. Considerando la información de la liquidación anterior, ¿cuál es el monto correcto que debe pagarse al trabajador?"
  ],
  "steps": [
   "La clave conserva la cesantía dada y asume salud al 7 %.",
   "$1.063.958 − $948.958 × (0,1242 + 0,07) − $6.384 ≈ $873.286.",
   "El seguro informado tampoco coincide con el 0,6 % del imponible corregido."
  ]
 },
 "ECEP 2017 · P44": {
  "blocks": [
   "Una empresa tiene el siguiente resumen anual de sus remuneraciones y debe calcular su inversión en capacitación para el próximo año, haciendo uso de la franquicia tributaria del SENCE: REMUNERACIONES ANUALES",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$ 230.000.000"
    ],
    [
     "Horas extra",
     "$ 35.000.000"
    ],
    [
     "Bonos",
     "$ 70.000.000"
    ],
    [
     "Remuneración imponible",
     "$ 335.000.000"
    ],
    [
     "Movilización",
     "$ 25.000.000"
    ],
    [
     "Colación",
     "$ 15.000.000"
    ],
    [
     "Total haberes",
     "$ 375.000.000"
    ]
   ],
   "¿Cuál es el monto disponible para que la empresa use la franquicia tributaria del SENCE, según las remuneraciones pagadas?"
  ],
  "steps": [
   "Para esta planilla se aplica el 1 % de las remuneraciones imponibles anuales.",
   "$335.000.000 × 0,01 = $3.350.000.",
   "Incluir colación y movilización inflaría la base."
  ]
 },
 "ECEP 2024 · P49": {
  "blocks": [
   "Lea la siguiente información de una trabajadora: LIQUIDACIÓN DE SUELDO MAYO 2022",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$580.000"
    ],
    [
     "Gratificación 25 %",
     "$145.000"
    ],
    [
     "Bono de producción",
     "$124.000"
    ],
    [
     "Colación",
     "$35.000"
    ],
    [
     "Movilización",
     "$35.000"
    ]
   ],
   "11,44 % AFP 1,5 % APV 7 % Salud 2,3 % Adicional Isapre",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "TOTAL SUELDO LÍQUIDO",
     "$714.614"
    ]
   ],
   "Considerando los datos contenidos en la liquidación anterior, ¿cuál es el monto que corresponde a los descuentos legales?"
  ]
 },
 "ECEP 2024 · P50": {
  "blocks": [
   "Lea la siguiente información laboral de una trabajadora con contrato indefinido: Mes de abril 2023",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo Base",
     "$1.000.000"
    ],
    [
     "Gratificación",
     "$162.292"
    ],
    [
     "Colación",
     "$30.000"
    ],
    [
     "Bono de producción",
     "$100.000"
    ],
    [
     "Movilización",
     "$30.000"
    ],
    [
     "AFP",
     "12,88 %"
    ],
    [
     "Salud Isapre pactado en",
     "3 UF"
    ],
    [
     "Valor UF",
     "$35.838,55"
    ],
    [
     "Tope AFP (81,6 UF)",
     "$2.924.426"
    ],
    [
     "Tope Seguro de Cesantía (122,6 UF)",
     "$4.393.806"
    ]
   ],
   "Considerando la información presentada, ¿qué monto corresponde a las imposiciones?"
  ],
  "steps": [
   "Imponible: 1.000.000 + 162.292 + 100.000 = 1.262.292.",
   "AFP 12,88% 162.583 + salud 3 UF 107.516 + seguro de cesantía 0,6% 7.574 = 277.673."
  ]
 },
 "ECEP 2024 · P51": {
  "blocks": [
   "Lea la siguiente información sobre un trabajador que cumple funciones de entrega de delivery, con contrato indefinido:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "UF 30/04/2023",
     "$35.838,55"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "AFP Descuento",
     "11,27 %"
    ],
    [
     "Institución de salud pactado",
     "1,2 UF"
    ],
    [
     "N◦ horas extras al 50 %",
     "10"
    ],
    [
     "Seguro de vida",
     "$35.839"
    ],
    [
     "Años de antigüedad",
     "2 años"
    ],
    [
     "Sueldo base",
     "$410.000"
    ],
    [
     "Horas extras",
     "$31.889"
    ],
    [
     "Asignación movilización",
     "$45.000"
    ],
    [
     "Asignación colación",
     "$30.000"
    ]
   ],
   "Considerando la información anterior, ¿cuánto es el monto total de descuentos previsionales por pagar al trabajador en el mes de mayo de 2023?"
  ],
  "steps": [
   "Imponible: 410.000 + 31.889 = 441.889.",
   "AFP 11,27% 49.801 + salud 1,2 UF 43.006 + seguro de cesantía 0,6% 2.651 = 95.458.",
   "El seguro de vida no es descuento previsional."
  ]
 },
 "ECEP 2024 · P52": {
  "blocks": [
   "Lea la siguiente información de un trabajador con contrato indefinido que cumple funciones como auxiliar administrativo:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "UF 09/05/2023",
     "35.956,37"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "AFP",
     "11,44 %"
    ],
    [
     "Inst. de salud pactado",
     "3,29 UF"
    ],
    [
     "N◦ horas extras al 50 %",
     "5"
    ]
   ],
   "Datos asociados al trabajador:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "950.380"
    ],
    [
     "Horas extras",
     "36.959"
    ],
    [
     "Asignación movilización",
     "5.800"
    ],
    [
     "Asignación colación",
     "10.300"
    ],
    [
     "Asignación pérdida caja",
     "31.280"
    ]
   ],
   "Considerando la información anterior, ¿cuánto es el monto correspondiente al total de las imposiciones?"
  ],
  "steps": [
   "Imponible: 950.380 + 36.959 = 987.339; movilización, colación y pérdida de caja no imponen.",
   "AFP 112.952 + salud 3,29 UF 118.296 + cesantía 0,6% 5.924 = 237.172."
  ]
 },
 "ECEP 2024 · P54": {
  "blocks": [
   "Lea la siguiente información relacionada con el fin de contrato de un profesional:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha inicio contrato",
     "02 de septiembre de 2022"
    ],
    [
     "Fecha término contrato",
     "10 de mayo de 2023"
    ],
    [
     "Sueldo base",
     "$738.000"
    ],
    [
     "Causal de término",
     "Artículo 159 N° 2 del Código del Trabajo"
    ],
    [
     "Tipo de contrato",
     "Indefinido"
    ]
   ],
   "Septiembre de 2022",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "",
     "1",
     "2",
     "3",
     "4"
    ],
    [
     "5",
     "6",
     "7",
     "8",
     "9",
     "10",
     "11"
    ],
    [
     "12",
     "13",
     "14",
     "15",
     "16",
     "17",
     "18"
    ],
    [
     "19",
     "20",
     "21",
     "22",
     "23",
     "24",
     "25"
    ],
    [
     "26",
     "27",
     "28",
     "29",
     "30",
     "",
     ""
    ]
   ],
   "Mayo de 2023",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7"
    ],
    [
     "8",
     "9",
     "10",
     "11",
     "12",
     "13",
     "14"
    ],
    [
     "15",
     "16",
     "17",
     "18",
     "19",
     "20",
     "21"
    ],
    [
     "22",
     "23",
     "24",
     "25",
     "26",
     "27",
     "28"
    ],
    [
     "29",
     "30",
     "31",
     "",
     "",
     "",
     ""
    ]
   ],
   "Considerando la información anterior, ¿cuántos días corresponden al feriado legal proporcional del finiquito de este trabajador? Calcule sin decimales."
  ]
 },
 "ECEP 2024 · P56": {
  "blocks": [
   "La gerenta de operaciones de una empresa, que posee contrato indefinido, registra los siguientes antecedentes en su liquidación de remuneraciones para el mes de mayo del año 2022:",
   [
    [
     "HABERES",
     "MONTO"
    ],
    [
     "Sueldo Base",
     "$2.350.000"
    ],
    [
     "Gratificación",
     "$300.000"
    ],
    [
     "Bono por Metas",
     "$650.000"
    ],
    [
     "Bono Colación",
     "$150.000"
    ],
    [
     "Bono de Locomoción",
     "$110.000"
    ],
    [
     "Total",
     "$3.560.000"
    ]
   ],
   "Considerar:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo Mínimo",
     "$380.000"
    ],
    [
     "AFP",
     "11,45 %"
    ],
    [
     "Isapre",
     "7,3 UF"
    ],
    [
     "Valor UF (23-05-2022)",
     "$32.176,49"
    ],
    [
     "Seguro de cesantía Tope (122,6 UF)",
     "$4.006.512"
    ]
   ],
   "Considerando los datos anteriores, ¿cuánto es el monto del seguro de cesantía de la trabajadora?"
  ],
  "steps": [
   "Imponible: 2.350.000 + 300.000 + 650.000 = 3.300.000, bajo el tope.",
   "Al trabajador indefinido le corresponde 0,6%: 19.800."
  ]
 },
 "ECEP 2024 · P57": {
  "blocks": [
   "Lea la siguiente información que presenta los datos de una trabajadora con contrato indefinido:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha ingreso",
     "04-05-16"
    ],
    [
     "Cargas",
     "2"
    ],
    [
     "Cargo",
     "Técnico constructor"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "Horas extras al 50 %",
     "7"
    ],
    [
     "AFP",
     "11,45 %"
    ],
    [
     "Isapre",
     "7,2 UF"
    ]
   ],
   [
    [
     "Descripción",
     "MONTO $"
    ],
    [
     "Sueldo base",
     "1.450.000"
    ],
    [
     "Bono",
     "240.000"
    ],
    [
     "Gratificación",
     "162.292"
    ],
    [
     "Horas extras",
     "78.944"
    ],
    [
     "Colación",
     "84.000"
    ],
    [
     "Movilización",
     "36.000"
    ],
    [
     "Cotización AFP",
     "221.127"
    ],
    [
     "APV régimen B",
     "75.000"
    ],
    [
     "Cotización isapre",
     "135.187"
    ],
    [
     "Cotización adicional",
     "121.257"
    ],
    [
     "Seguro cesantía",
     "11.587"
    ]
   ],
   "Monto de cálculo del Impuesto Único de Segunda Categoría",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja",
     "Tasa máx."
    ],
    [
     "—",
     "$842.238,00",
     "Exento",
     "—",
     "Exento"
    ],
    [
     "$ 842.238,01",
     "$ 1.871.640,00",
     "0,04",
     "$ 33.689,52",
     "2,20 %"
    ],
    [
     "$ 1.871.640,01",
     "$3.119.400,00",
     "0,08",
     "$ 108.555,12",
     "4,52 %"
    ],
    [
     "$ 3.119.400,01",
     "$ 4.367.160,00",
     "0,135",
     "$ 280.122,12",
     "7,09 %"
    ],
    [
     "$ 4.367.160,01",
     "$ 5.614.920,00",
     "0,23",
     "$ 695.002,32",
     "10,62 %"
    ],
    [
     "$ 5.614.920,01",
     "$ 7.486.560,00",
     "0,304",
     "$ 1.110.506,40",
     "15,57 %"
    ],
    [
     "$ 7.486.560,01",
     "$ 9.358.200,00",
     "0,35",
     "$ 1.454.888,16",
     "19,45 %"
    ],
    [
     "$ 9.358.200,01",
     "Y MÁS",
     "0,4",
     "$ 1.922.798,16",
     "Más de 19,45 %"
    ]
   ],
   "Valor UF al 13/04/2023: $35.617,017",
   "Según los datos anteriores, ¿cuánto es el monto del impuesto único de la trabajadora?"
  ],
  "steps": [
   "Suma sueldo, bono, gratificación y horas extras. El imponible es $1.931.236.",
   "Resta AFP $221.127, APV B $75.000, salud $135.187 y cesantía $11.587. La base queda en $1.488.335.",
   "La clave usa el tramo del 4 %. $1.488.335 × 0,04 − $33.689,52 = $25.843,88.",
   "La opción A descuenta además $121.257 del plan adicional. Esa rebaja no entra en la base usada por la pauta."
  ],
  "why": [
   "Revisa la cotización adicional de salud. Al descontarla se reduce de más la base tributaria de la pauta.",
   "",
   "Verifica si restaste el seguro de cesantía.",
   "Comprueba el tramo y las deducciones permitidas."
  ]
 },
 "ECEP 2022 · P20": {
  "blocks": [
   "Observe el siguiente cuadro con los activos y pasivos de una empresa (cifras en M$):",
   [
    [
     "Indicador",
     "Valor"
    ],
    [
     "Activos de corto plazo",
     "8.000"
    ],
    [
     "Inventario incluido",
     "3.500"
    ],
    [
     "Activos de largo plazo",
     "2.000"
    ],
    [
     "Pasivos de corto plazo",
     "5.000"
    ],
    [
     "Pasivos de largo plazo",
     "3.000"
    ],
    [
     "Patrimonio informado",
     "390"
    ],
    [
     "Razón corriente",
     "1,6"
    ],
    [
     "Prueba ácida",
     "0,9"
    ]
   ],
   "Considerando los datos anteriores, ¿cómo se interpretan ambos indicadores?"
  ]
 },
 "ECEP 2022 · P22": {
  "blocks": [
   "En una empresa con determinada actividad económica, se dan los siguientes resultados, según los distintos conceptos con los que se cuenta a la hora de calcular los valores (cifras en M$):",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Ventas netas",
     "300 000"
    ],
    [
     "Costo de ventas",
     "100 000"
    ],
    [
     "Gastos administrativos",
     "10000"
    ],
    [
     "Gastos de ventas",
     "5000"
    ],
    [
     "Depreciación",
     "5000"
    ],
    [
     "Gastos financieros",
     "5000"
    ],
    [
     "Impuestos",
     "15000"
    ]
   ],
   "Considerando los conceptos que se presentan, ¿cuánto es el valor de la Utilidad Operativa para el Estado de Resultados?"
  ]
 },
 "ECEP 2022 · P23": {
  "blocks": [
   "Observe los siguientes registros contables de las operaciones realizadas por una empresa el 31 de diciembre de 2021, correspondientes a ingresos y gastos (cifras en M$):",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Gastos financieros",
     "10 600"
    ],
    [
     "Costo de ventas",
     "280 000"
    ],
    [
     "Devoluciones sobre ventas",
     "5400"
    ],
    [
     "Otros gastos",
     "4600"
    ],
    [
     "Gastos de administración y ventas",
     "178 000"
    ],
    [
     "Ingresos de actividades ordinarias",
     "274 000"
    ],
    [
     "Otros ingresos",
     "9800"
    ],
    [
     "Rebajas sobre ventas",
     "4600"
    ]
   ],
   "Considerando los registros anteriores, ¿cuánto es la pérdida que se refleja en el estado de resultados antes del impuesto?"
  ]
 },
 "ECEP 2022 · P48": {
  "blocks": [
   "La siguiente información pertenece a un trabajador que cumple funciones como conductor de una empresa de transportes, que debe recorrer dos ciudades y pernoctar fuera de su domicilio en ocasiones. HABERES",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo Base",
     "$580 000"
    ],
    [
     "Viático",
     "$30 000"
    ],
    [
     "Locomoción",
     "$25 000"
    ],
    [
     "Alimentación",
     "$36 000"
    ],
    [
     "Bono por vuelta",
     "$110 000"
    ],
    [
     "Reembolso gastos",
     "$15 800"
    ],
    [
     "Gratificación",
     "$85 000"
    ],
    [
     "Horas extras (2)",
     "$16 800"
    ]
   ],
   "Considerando la información anterior, ¿cuál es el monto imponible que debe recibir el trabajador?"
  ],
  "steps": [
   "Imponible: 580.000 + 110.000 + 85.000 + 16.800 = 791.800.",
   "Viático, locomoción, alimentación y reembolso de gastos no imponen."
  ]
 },
 "ECEP 2022 · P49": {
  "blocks": [
   "Una empresa requiere determinar la asignación familiar para un trabajador dependiente según los siguientes datos correspondientes al promedio de los haberes imponibles y no imponibles del semestre enero-junio anterior al periodo en que comenzará a devengar la asignación: Liquidación de Sueldo",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$350 000"
    ],
    [
     "Gratificaciones",
     "$87 500"
    ],
    [
     "Horas extra",
     "$64 653"
    ],
    [
     "Bono de producción",
     "$113 653"
    ],
    [
     "Asignación colación",
     "$25 500"
    ],
    [
     "Asignación locomoción",
     "$20 000"
    ],
    [
     "AFP",
     "$63 052"
    ],
    [
     "AFC",
     "$3 307"
    ],
    [
     "FONASA",
     "$38 581"
    ]
   ],
   "Considerando la información anterior, ¿cuál es el monto imponible para determinar la asignación familiar que le corresponde al trabajador?"
  ]
 },
 "ECEP 2022 · P50": {
  "blocks": [
   "Lea los siguientes datos de la liquidación de sueldo de un trabajador con contrato indefinido que cumple funciones de estafeta-chofer en una empresa:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "UF 05-01-2022",
     "$31 016,68"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "AFP/CAJA Descuento",
     "11,44%"
    ],
    [
     "Institución de salud pactado",
     "3,27 UF"
    ],
    [
     "Número de horas extras al 50%",
     "5"
    ],
    [
     "Sueldo base",
     "$850 380"
    ],
    [
     "Horas extras",
     "$33 070"
    ],
    [
     "Asignación movilización",
     "$1 358"
    ],
    [
     "Asignación colación",
     "$1 287"
    ],
    [
     "Asignación pérdida de caja",
     "$5 321"
    ]
   ],
   "Considerando los datos anteriores, ¿cuál es el monto correspondiente al total de las imposiciones?"
  ],
  "steps": [
   "Imponible: 850.380 + 33.070 = 883.450.",
   "AFP 11,44% 101.067 + salud 3,27 UF 101.425 + cesantía 0,6% 5.301 ≈ 207.792."
  ]
 },
 "ECEP 2022 · P51": {
  "blocks": [
   "En una empresa se debe calcular el monto correspondiente al seguro de cesantía para un trabajador con contrato a plazo indefinido, de acuerdo con la siguiente información: Remuneraciones de enero del 2022",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$1 698 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Colación",
     "$100 000"
    ],
    [
     "Movilización",
     "$60 000"
    ],
    [
     "Viático",
     "$90 000"
    ],
    [
     "Bono",
     "$255 000"
    ],
    [
     "Horas extras",
     "$28 345"
    ],
    [
     "UF",
     "$31 016,68"
    ],
    [
     "Tope seguro de cesantía",
     "122,6 UF"
    ]
   ],
   "De acuerdo con la normativa vigente, ¿cuánto es el valor a pagar por el seguro de cesantía?"
  ],
  "steps": [
   "Imponible: 1.698.000 + 119.146 + 255.000 + 28.345 = 2.100.491, bajo el tope.",
   "El aporte del empleador (2,4%) es 50.412."
  ]
 },
 "ECEP 2023 · P33": {
  "blocks": [
   "Una trabajadora con contrato indefinido, que se desempeña óptimamente como administrativa de una empresa, cuenta con los siguientes datos:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "UF 04/08/2022",
     "33.455,92"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "AFP",
     "11,27%"
    ],
    [
     "Inst. de salud pactado",
     "3,14 UF"
    ],
    [
     "N° horas extras al 50%",
     "1"
    ],
    [
     "Sueldo base",
     "822.512"
    ],
    [
     "Horas extras",
     "44.781"
    ],
    [
     "Asignación movilización",
     "742"
    ],
    [
     "Asignación colación",
     "607"
    ],
    [
     "Asignación pérdida Caja",
     "4.721"
    ]
   ],
   "Considerando los datos anteriores, ¿cuánto es el monto correspondiente al total de las imposiciones?"
  ],
  "steps": [
   "Imponible: 822.512 + 44.781 = 867.293.",
   "AFP 11,27% 97.744 + salud 3,14 UF 105.052 + cesantía 0,6% 5.204 ≈ 207.998."
  ]
 },
 "ECEP 2023 · P34": {
  "blocks": [
   "Lea la siguiente información, que contiene los datos de un trabajador con contrato indefinido:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha ingreso",
     "04-05-2016"
    ],
    [
     "Cargas",
     "2"
    ],
    [
     "Cargo",
     "Técnico constructor"
    ],
    [
     "Días trabajados",
     "30"
    ],
    [
     "AFP",
     "10,58%"
    ],
    [
     "Horas extras al 50%",
     "7"
    ],
    [
     "Isapre",
     "7,2 UF"
    ],
    [
     "Sueldo base",
     "1.713.000"
    ],
    [
     "Bono",
     "750.000"
    ],
    [
     "Gratificación",
     "150.417"
    ],
    [
     "Colación",
     "84.000"
    ],
    [
     "Movilización",
     "36.000"
    ],
    [
     "APV",
     "75.000"
    ],
    [
     "Cotización adicional",
     "48.758"
    ],
    [
     "Seguro cesantía",
     "16.240"
    ],
    [
     "Impuesto único",
     "69.912"
    ],
    [
     "Anticipo bono",
     "350.000"
    ]
   ],
   "Valor UF al 30/06/2022: $33.086,83 Considerando los datos presentados, ¿cuál debiera ser el valor descontado por la AFP al trabajador, durante el mes de junio de 2022?"
  ],
  "steps": [
   "El imponible supera el tope de 81,6 UF (2.699.885 con la UF del mes).",
   "AFP 10,58% sobre el tope = 285.648."
  ]
 },
 "ECEP 2022 · P52": {
  "blocks": [
   "Lea los siguientes datos de la remuneración de un trabajador de una empresa financiera: Descripción MONTO",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$1 698 000"
    ],
    [
     "Bono",
     "$255 000"
    ],
    [
     "Gratificación",
     "$119 146"
    ],
    [
     "Horas extras",
     "$132 067"
    ],
    [
     "Colación",
     "$100 000"
    ],
    [
     "Movilización",
     "$60 000"
    ],
    [
     "Viático",
     "$90 000"
    ],
    [
     "APV régimen B",
     "$100 000"
    ],
    [
     "Cotización Isapre",
     "$197 114"
    ],
    [
     "Seguro cesantía",
     "$13 225"
    ],
    [
     "Anticipo bono",
     "$100 000"
    ],
    [
     "Sueldo Mínimo",
     "$337 000 brutos"
    ],
    [
     "AFP",
     "11,8%"
    ],
    [
     "Valor UF (05-01-2022)",
     "$31 016,68"
    ]
   ],
   "TABLA DE IMPUESTOS DICIEMBRE 2021",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja"
    ],
    [
     "—",
     "731.308,50",
     "Exento",
     "—"
    ],
    [
     "731.308,51",
     "1.625.130",
     "0,04",
     "29.252,34"
    ],
    [
     "1.625.130,01",
     "2.708.550",
     "0,08",
     "94.257,54"
    ],
    [
     "2.708.550,01",
     "3.791.970",
     "0,135",
     "243.227,79"
    ],
    [
     "3.791.970,01",
     "4.875.390",
     "0,23",
     "603.464,94"
    ],
    [
     "4.875.390,01",
     "6.500.520",
     "0,304",
     "964.243,80"
    ],
    [
     "6.500.520,01",
     "16.793.010",
     "0,35",
     "1.263.267,72"
    ],
    [
     "16.793.010,01",
     "En adelante",
     "0,4",
     "2.102.918,22"
    ]
   ],
   "Según estos datos, ¿cuál es el monto asociado al impuesto único del trabajador?"
  ],
  "steps": [
   "Imponible = $1.698.000 + $255.000 + $119.146 + $132.067 = $2.204.213.",
   "La pauta considera 11,8 % de AFP y 7 % de salud. Resta además $13.225 de cesantía y $100.000 de APV B. La base es $1.676.596 aproximadamente.",
   "Aplica 0,08 y resta $94.257,54. El impuesto redondeado es $39.870."
  ]
 },
 "ECEP 2022 · P24": {
  "blocks": [
   "Observe el siguiente cuadro con los activos y pasivos de una empresa:",
   "Extracto de las partidas corrientes del balance de 2018",
   [
    [
     "Activos corrientes",
     "Importe"
    ],
    [
     "Disponibles",
     "7.982"
    ],
    [
     "Depósitos a plazo",
     "51.447"
    ],
    [
     "Valores negociables",
     "65.211"
    ],
    [
     "Deudores por venta",
     "56.294"
    ],
    [
     "Documentos por cobrar",
     "35.623"
    ],
    [
     "Deudores varios",
     "15.858"
    ],
    [
     "Cuenta corriente relacionada",
     "2.998"
    ],
    [
     "Existencias",
     "206.119"
    ],
    [
     "Otros activos circulantes",
     "61.489"
    ],
    [
     "Total circulante",
     "503.021"
    ]
   ],
   [
    [
     "Pasivos corrientes",
     "Importe"
    ],
    [
     "Obligaciones",
     "174.523"
    ],
    [
     "Obligaciones con el público, porción corriente",
     "16.446"
    ],
    [
     "Cuentas por pagar",
     "57.950"
    ],
    [
     "Empresas relacionadas",
     "2.232"
    ],
    [
     "Documentos por pagar",
     "29.745"
    ],
    [
     "Total circulante",
     "280.896"
    ]
   ],
   "Considerando los datos anteriores, ¿cuál es el valor del indicador de liquidez prueba ácida?"
  ],
  "steps": [
   "Separa los activos realizables sin vender inventario. 503.021 − 206.119 = 296.902.",
   "Divide por las deudas de corto plazo. 296.902 ÷ 280.896 ≈ 1,06 veces."
  ]
 },
 "ECEP 2022 · P25": {
  "blocks": [
   "Una tienda de artículos de belleza importa sus productos desde el extranjero, los cuales no están afectos a impuestos adicionales ni a rebajas arancelarias. Los valores de referencia son los siguientes:",
   [
    [
     "Base de referencia",
     "Importe"
    ],
    [
     "FOB",
     "US$10.000"
    ],
    [
     "CIF",
     "US$12.000"
    ]
   ],
   "Al importar estos productos, ¿cuál sería el total de los tributos aduaneros que debería pagar la empresa?"
  ],
  "choices": [
   [
    [
     "Tributo",
     "Tasa",
     "Base US$",
     "Monto US$"
    ],
    [
     "Derecho ad valorem",
     "6 %",
     "12.000",
     "720,00"
    ],
    [
     "IVA",
     "19 %",
     "12.720",
     "2.416,80"
    ],
    [
     "Total",
     "",
     "",
     "3.136,80"
    ]
   ],
   [
    [
     "Tributo",
     "Tasa",
     "Base US$",
     "Monto US$"
    ],
    [
     "Impuesto específico CEX",
     "6 %",
     "12.000",
     "720,00"
    ],
    [
     "IVA",
     "19 %",
     "12.000",
     "2.280,00"
    ],
    [
     "Total",
     "",
     "",
     "3.000,00"
    ]
   ],
   [
    [
     "Tributo",
     "Tasa",
     "Base US$",
     "Monto US$"
    ],
    [
     "IVA",
     "19 %",
     "10.000",
     "1.900,00"
    ],
    [
     "Total",
     "",
     "",
     "1.900,00"
    ]
   ],
   [
    [
     "Tributo",
     "Tasa",
     "Base US$",
     "Monto US$"
    ],
    [
     "Derecho ad valorem",
     "6 %",
     "10.000",
     "600,00"
    ],
    [
     "Total",
     "",
     "",
     "600,00"
    ]
   ]
  ],
  "why": [
   "",
   "En el IVA falta incluir US$720 del derecho ad valorem. Eso explica los US$136,80 que faltan.",
   "Aplicaste solo IVA al FOB. Revisa también el flete, el seguro y el arancel.",
   "Usaste el FOB y omitiste el IVA."
  ],
  "steps": [
   "Derecho ad valorem = US$12.000 × 0,06 = US$720.",
   "Base de IVA = US$12.000 + US$720 = US$12.720. IVA = US$12.720 × 0,19 = US$2.416,80.",
   "Los tributos suman US$720 + US$2.416,80 = US$3.136,80."
  ]
 },
 "ECEP 2023 · P9": {
  "blocks": [
   "Adaptación de la actividad de libro diario. El grupo pagó parte de una compra mediante cheque y dejó el resto pendiente. Se muestra solo el movimiento que debe revisar.",
   "12 de marzo · Factura afecta a IVA del 19 %",
   [
    [
     "Antecedente",
     "Monto"
    ],
    [
     "Mercaderías netas",
     "$670.000"
    ],
    [
     "Cheque al día",
     "$400.000"
    ],
    [
     "Saldo",
     "A 30 días"
    ]
   ],
   "El grupo calculó lo que quedaba por pagar restando el cheque del valor neto de las mercaderías.",
   "¿Qué pregunta formulada por el docente a estos estudiantes, les permite identificar el error que cometieron en la operación?"
  ],
  "steps": [
   "Calcula el IVA crédito fiscal. $670.000 × 19 % = $127.300.",
   "El total adeudado al proveedor es $797.300. Tras el pago quedan pendientes $397.300.",
   "La pregunta A orienta a contrastar la deuda con el total de la factura. La transcripción del libro original tenía caracteres ilegibles, por eso se aisló la compra."
  ]
 },
 "ECEP 2023 · P11": {
  "blocks": [
   "Un docente solicita al curso contabilizar la centralización de compras y ventas de una empresa para calcular el IVA. Un grupo de estudiantes presenta el siguiente resultado:",
   "Registro de compras presentado por el grupo",
   [
    [
     "Factura",
     "Neto",
     "IVA CF",
     "Total"
    ],
    [
     "755",
     "476.000",
     "76.000",
     "400.000"
    ],
    [
     "765",
     "178.500",
     "28.500",
     "150.000"
    ],
    [
     "777",
     "357.000",
     "57.000",
     "300.000"
    ],
    [
     "Totales",
     "1.011.500",
     "161.500",
     "850.000"
    ]
   ],
   "Registro de ventas presentado por el grupo",
   [
    [
     "Factura",
     "Neto",
     "IVA DF",
     "Total"
    ],
    [
     "407",
     "1.071.000",
     "171.000",
     "900.000"
    ],
    [
     "408",
     "892.500",
     "142.500",
     "750.000"
    ],
    [
     "Totales",
     "1.963.500",
     "313.500",
     "1.650.000"
    ]
   ],
   "Al observar el cuadro presentado por el grupo, el profesor detecta que se presenta un problema frecuente al efectuar este tipo de operaciones. ¿Qué orientación puede entregar el docente para que sus estudiantes identifiquen el error cometido?"
  ],
  "steps": [
   "Prueba con la compra 755. Un neto de $400.000 más IVA de $76.000 suma $476.000.",
   "El grupo invirtió las columnas de neto y total. El mismo error se repite en las ventas.",
   "La pregunta A guía la revisión del traspaso de cifras. Recalcular porcentajes por sí solo no corrige la ubicación."
  ]
 },
 "ECEP 2023 · P35": {
  "blocks": [
   "Lea la siguiente información de una trabajadora:",
   [
    [
     "Antecedente",
     "Dato"
    ],
    [
     "Ingreso",
     "15/03/2021"
    ],
    [
     "Contrato",
     "Plazo fijo, luego indefinido desde julio"
    ],
    [
     "Sueldo inicial",
     "$420.000"
    ],
    [
     "Sueldo desde julio",
     "$510.000"
    ],
    [
     "Término",
     "17/11/2021"
    ]
   ],
   "Noviembre de 2021",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7"
    ],
    [
     "8",
     "9",
     "10",
     "11",
     "12",
     "13",
     "14"
    ],
    [
     "15",
     "16",
     "17",
     "18",
     "19",
     "20",
     "21"
    ],
    [
     "22",
     "23",
     "24",
     "25",
     "26",
     "27",
     "28"
    ],
    [
     "29",
     "30",
     "",
     "",
     "",
     "",
     ""
    ]
   ],
   "Si la empresa decide poner fin a su contrato, ¿cuántos días se deben considerar para el pago del feriado proporcional a la trabajadora y cuál es el monto?"
  ],
  "choices": [
   [
    [
     "Días",
     "Total"
    ],
    [
     "10,08",
     "$141.120"
    ]
   ],
   [
    [
     "Días",
     "Total"
    ],
    [
     "10,08",
     "$171.360"
    ]
   ],
   [
    [
     "Días",
     "Total"
    ],
    [
     "14,08",
     "$197.120"
    ]
   ],
   [
    [
     "Días",
     "Total"
    ],
    [
     "14,08",
     "$239.360"
    ]
   ]
  ],
  "steps": [
   "Ocho meses y dos días generan 8 × 1,25 + 2 × 1,25 ÷ 30 ≈ 10,08 días hábiles.",
   "Cuenta desde el 18 de noviembre. Se añaden los fines de semana del 20–21 y 27–28. La pauta usa 14,08 días corridos.",
   "El último sueldo diario es $510.000 ÷ 30 = $17.000. Multiplica por 14,08 para llegar a $239.360."
  ],
  "why": [
   "Faltan los fines de semana y el sueldo vigente.",
   "Usaste el sueldo final, pero faltan cuatro días de fin de semana.",
   "Revisa el sueldo vigente al término.",
   ""
  ]
 },
 "ECEP 2023 · P37": {
  "blocks": [
   "Lea la siguiente información sobre una trabajadora con contrato indefinido que fue despedida en el mes de mayo, aludiendo a la causal necesidades de la empresa:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha inicio contrato",
     "14/11/2016"
    ],
    [
     "Fecha aviso despido",
     "31/05/2022"
    ],
    [
     "Fecha fin del contrato",
     "31/05/2022"
    ],
    [
     "Días pagados",
     "70"
    ]
   ],
   "Mayo de 2022",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "",
     "",
     "",
     "",
     "1"
    ],
    [
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8"
    ],
    [
     "9",
     "10",
     "11",
     "12",
     "13",
     "14",
     "15"
    ],
    [
     "16",
     "17",
     "18",
     "19",
     "20",
     "21",
     "22"
    ],
    [
     "23",
     "24",
     "25",
     "26",
     "27",
     "28",
     "29"
    ],
    [
     "30",
     "31",
     "",
     "",
     "",
     "",
     ""
    ]
   ],
   "Junio de 2022",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "1",
     "2",
     "3",
     "4",
     "5"
    ],
    [
     "6",
     "7",
     "8",
     "9",
     "10",
     "11",
     "12"
    ],
    [
     "13",
     "14",
     "15",
     "16",
     "17",
     "18",
     "19"
    ],
    [
     "20",
     "21",
     "22",
     "23",
     "24",
     "25",
     "26"
    ],
    [
     "27",
     "28",
     "29",
     "30",
     "",
     "",
     ""
    ]
   ],
   "Según la información presentada, ¿cuántos días se deben considerar como total de vacaciones proporcionales para la trabajadora?"
  ]
 },
 "ECEP 2023 · P39": {
  "blocks": [
   "Observe la siguiente información de un trabajador con contrato indefinido, que fue despedido, aludiendo a la causal necesidades de la empresa, en el mes de mayo:",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Fecha inicio contrato",
     "14/11/2016"
    ],
    [
     "Fecha aviso despido",
     "31/05/2022"
    ],
    [
     "Fecha fin del contrato",
     "31/05/2022"
    ],
    [
     "Días pagados",
     "70"
    ],
    [
     "Sueldo base",
     "$1.290.822"
    ],
    [
     "Ingreso mínimo mensual de abril 2022",
     "$350.000"
    ],
    [
     "Gratificación legal",
     "$138.542"
    ]
   ],
   "Mayo de 2022",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "",
     "",
     "",
     "",
     "1"
    ],
    [
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8"
    ],
    [
     "9",
     "10",
     "11",
     "12",
     "13",
     "14",
     "15"
    ],
    [
     "16",
     "17",
     "18",
     "19",
     "20",
     "21",
     "22"
    ],
    [
     "23",
     "24",
     "25",
     "26",
     "27",
     "28",
     "29"
    ],
    [
     "30",
     "31",
     "",
     "",
     "",
     "",
     ""
    ]
   ],
   "Junio de 2022",
   [
    [
     "Lu",
     "Ma",
     "Mi",
     "Ju",
     "Vi",
     "Sá",
     "Do"
    ],
    [
     "",
     "",
     "1",
     "2",
     "3",
     "4",
     "5"
    ],
    [
     "6",
     "7",
     "8",
     "9",
     "10",
     "11",
     "12"
    ],
    [
     "13",
     "14",
     "15",
     "16",
     "17",
     "18",
     "19"
    ],
    [
     "20",
     "21",
     "22",
     "23",
     "24",
     "25",
     "26"
    ],
    [
     "27",
     "28",
     "29",
     "30",
     "",
     "",
     ""
    ]
   ],
   "De acuerdo con la información entregada, ¿cuánto es el monto correspondiente al total del finiquito que se debe pagar al trabajador?"
  ]
 },
 "ECEP 2023 · P40": {
  "blocks": [
   "Lea la información contenida en la siguiente tabla que muestra una liquidación de sueldo:",
   "AFP: 10,69% ISAPRE: 3,1 UF UF 09/06/2022: $32.811,71",
   [
    [
     "Concepto",
     "Valor"
    ],
    [
     "Sueldo base",
     "$800.000"
    ],
    [
     "Bono",
     "$250.000"
    ],
    [
     "Gratificación",
     "$150.417"
    ],
    [
     "Horas extras",
     "$31.111"
    ],
    [
     "Colación",
     "$90.000"
    ],
    [
     "Movilización",
     "$36.000"
    ],
    [
     "Cotización AFP",
     "$85.520"
    ],
    [
     "APV",
     "$50.000"
    ],
    [
     "Cotización ISAPRE",
     "$86.207"
    ],
    [
     "Cotización adicional",
     "$15.509"
    ],
    [
     "Seguro cesantía",
     "$5.062"
    ],
    [
     "Anticipo bono",
     "$150.000"
    ]
   ],
   "Junio de 2022 · Extracto de los tramos aplicables",
   [
    [
     "Desde",
     "Hasta",
     "Factor",
     "Rebaja"
    ],
    [
     "—",
     "777.019,50",
     "Exento",
     "—"
    ],
    [
     "777.019,51",
     "1.726.710",
     "0,04",
     "31.080,78"
    ],
    [
     "1.726.710,01",
     "2.877.850",
     "0,08",
     "100.149,18"
    ]
   ],
   "Considerando la información anterior, ¿cuánto es el monto del impuesto único a pagar a la trabajadora?"
  ],
  "steps": [
   "Imponible = $800.000 + $250.000 + $150.417 + $31.111 = $1.231.528.",
   "Para reproducir la clave se usan las cifras informadas. Resta AFP $85.520, salud $86.207, cesantía $5.062 y APV $50.000. Quedan $1.004.739.",
   "Impuesto = $1.004.739 × 0,04 − $31.080,78 = $9.108,78. Se redondea a $9.109.",
   "La AFP transcrita no equivale al 10,69 % del imponible total. Se conserva la clave histórica con esa reserva."
  ],
  "caution": true
 },
 "ECEP 2020 · P33": {
  "choices": [
   [
    [
     "Cuenta",
     "Debe",
     "Haber"
    ],
    [
     "Indemnizaciones",
     "$50.000.000",
     "—"
    ],
    [
     "Provisión por indemnización",
     "—",
     "$50.000.000"
    ]
   ],
   [
    [
     "Cuenta",
     "Debe",
     "Haber"
    ],
    [
     "Indemnizaciones",
     "$95.000.000",
     "—"
    ],
    [
     "Provisión por indemnización",
     "—",
     "$95.000.000"
    ]
   ],
   null,
   null
  ]
 },
 "ECEP 2023 · P41": {
  "choices": [
   [
    [
     "Cuenta",
     "Debe",
     "Haber"
    ],
    [
     "Indemnizaciones",
     "$46.000.000",
     "—"
    ],
    [
     "Provisión por responsabilidades",
     "—",
     "$46.000.000"
    ]
   ],
   [
    [
     "Cuenta",
     "Debe",
     "Haber"
    ],
    [
     "Indemnizaciones",
     "$78.000.000",
     "—"
    ],
    [
     "Provisión por responsabilidades",
     "—",
     "$78.000.000"
    ]
   ],
   null,
   null
  ],
  "caution": true,
  "blocks": [
   "Varios trabajadores de una empresa interpusieron una demanda por despido improcedente. Los asesores jurídicos del área laboral de la compañía están elaborando una estrategia, pues creen que los trabajadores la ganarán, lo que implicaría readmitir a quienes habían sido despedidos. Ante esta posibilidad, se debe tener en cuenta que:",
   "El costo total estimado por el área de RRHH de la empresa es de $46.000.000.",
   "El costo total estimado por los trabajadores es de $78.000.000.",
   "Considerando la NIC (Norma Internacional de Contabilidad) 37,apartado a.2., ¿cuál sería el registro contable en caso de que el fallo sea finalmente, favorable para la empresa?"
  ],
  "steps": [
   "La clave A supone que al cierre hay una salida probable y una estimación fiable de $46.000.000.",
   "El enunciado también menciona un fallo final favorable a la empresa. Si el fallo elimina la obligación, se revisa y, si corresponde, se revierte la provisión. Distingue los dos momentos."
  ]
 },
 "Práctica · N21": {
  "choices": [
   [
    [
     "Trabajador",
     "Empleador"
    ],
    [
     "0,6 %",
     "2,4 %"
    ]
   ],
   [
    [
     "Trabajador",
     "Empleador"
    ],
    [
     "0 %",
     "3 %"
    ]
   ],
   [
    [
     "Trabajador",
     "Empleador"
    ],
    [
     "1,6 %",
     "1,4 %"
    ]
   ],
   [
    [
     "Trabajador",
     "Empleador"
    ],
    [
     "3 %",
     "0 %"
    ]
   ]
  ]
 },
 "ECEP 2017 · P42": {
  "steps": [
   "Desde noviembre de 2014 hasta el cierre de mayo de 2016 transcurren un año y siete meses.",
   "La fracción superior a seis meses agrega un año.",
   "2 × $500.000 = $1.000.000."
  ]
 },
 "Práctica · N31": {
  "steps": [
   "Ad valorem 6% × 10.000 = 600.",
   "IVA 19% × (CIF + ad valorem) = 19% × 10.600 = 2.014.",
   "Total = 2.614.",
   "Con certificado de origen de un país con TLC, el ad valorem puede quedar en 0%."
  ]
 },
 "Práctica · N32": {
  "steps": [
   "Liquidez corriente = AC / PC = 45 / 30 = 1,5.",
   "Lo que da 15.000.000 (AC − PC) es el capital de trabajo, no la liquidez.",
   "La rentabilidad se mide con utilidad sobre patrimonio o sobre activos."
  ]
 }
}
for(const q of bank) Object.assign(q,layouts[q.id])
