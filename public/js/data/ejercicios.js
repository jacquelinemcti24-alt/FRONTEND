const ejercicios = {
  jerarquia: [
    {
      id: 1,
      pregunta: "8 + 3 × 2",
      opciones: { a: "14", b: "22", c: "11" },
      correcta: "a",
      explicacion: "Paso 1: La multiplicación tiene prioridad sobre la suma.\n3 × 2 = 6\nPaso 2: Suma final.\n8 + 6 = 14"
    },
    {
      id: 2,
      pregunta: "10 − 4 ÷ 2",
      opciones: { a: "8", b: "3", c: "5" },
      correcta: "a",
      explicacion: "Paso 1: La división tiene mayor jerarquía que la resta.\n4 ÷ 2 = 2\nPaso 2: Resta final.\n10 − 2 = 8"
    },
    {
      id: 3,
      pregunta: "15 ÷ 3 + 2",
      opciones: { a: "7", b: "3", c: "5" },
      correcta: "a",
      explicacion: "Paso 1: La división se resuelve antes que la suma.\n15 ÷ 3 = 5\nPaso 2: Suma final.\n5 + 2 = 7"
    },
    {
      id: 4,
      pregunta: "4 × 5 − 10 ÷ 2",
      opciones: { a: "15", b: "5", c: "25" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicación y división primero.\n4 × 5 = 20\n10 ÷ 2 = 5\nPaso 2: Resta final.\n20 − 5 = 15"
    },
    {
      id: 5,
      pregunta: "6 + (2 × 4)",
      opciones: { a: "14", b: "32", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: El paréntesis es prioridad absoluta.\n2 × 4 = 8\nPaso 2: Suma final.\n6 + 8 = 14"
    },
    {
      id: 6,
      pregunta: "(10 − 2) × 3",
      opciones: { a: "24", b: "4", c: "30" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis primero.\n10 − 2 = 8\nPaso 2: Multiplicación final.\n8 × 3 = 24"
    },
    {
      id: 7,
      pregunta: "20 ÷ (2 + 3)",
      opciones: { a: "4", b: "13", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis primero.\n2 + 3 = 5\nPaso 2: División final.\n20 ÷ 5 = 4"
    },
    {
      id: 8,
      pregunta: "2³ + 4",
      opciones: { a: "12", b: "10", c: "16" },
      correcta: "a",
      explicacion: "Paso 1: Las potencias se resuelven antes que las sumas.\n2³ = 8\nPaso 2: Suma final.\n8 + 4 = 12"
    },
    {
      id: 9,
      pregunta: "5 × 2²",
      opciones: { a: "20", b: "100", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: La potencia tiene prioridad sobre la multiplicación.\n2² = 4\nPaso 2: Multiplicación final.\n5 × 4 = 20"
    },
    {
      id: 10,
      pregunta: "3 + 6 × (5 − 3)",
      opciones: { a: "15", b: "18", c: "9" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis.\n5 − 3 = 2\nPaso 2: Multiplicación.\n6 × 2 = 12\nPaso 3: Suma final.\n3 + 12 = 15"
    },
    {
      id: 11,
      pregunta: "12 ÷ 2 × 3",
      opciones: { a: "18", b: "2", c: "15" },
      correcta: "a",
      explicacion: "Paso 1: División y multiplicación tienen igual jerarquía, se opera de izquierda a derecha.\n12 ÷ 2 = 6\nPaso 2: Multiplicación final.\n6 × 3 = 18"
    },
    {
      id: 12,
      pregunta: "7 + 3² − 1",
      opciones: { a: "15", b: "99", c: "12" },
      correcta: "a",
      explicacion: "Paso 1: La potencia es prioridad.\n3² = 9\nPaso 2: Suma y resta de izquierda a derecha.\n7 + 9 = 16\n16 − 1 = 15"
    },
    {
      id: 13,
      pregunta: "2 × (4 + 1)²",
      opciones: { a: "50", b: "100", c: "34" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis.\n4 + 1 = 5\nPaso 2: Resolver la potencia.\n5² = 25\nPaso 3: Multiplicación final.\n2 × 25 = 50"
    },
    {
      id: 14,
      pregunta: "50 − 2 × 5²",
      opciones: { a: "0", b: "1200", c: "450" },
      correcta: "a",
      explicacion: "Paso 1: Resolver la potencia.\n5² = 25\nPaso 2: Multiplicación.\n2 × 25 = 50\nPaso 3: Resta final.\n50 − 50 = 0"
    },
    {
      id: 15,
      pregunta: "(18 + 2) ÷ (5 × 2)",
      opciones: { a: "2", b: "10", c: "20" },
      correcta: "a",
      explicacion: "Paso 1: Resolver ambos paréntesis.\n18 + 2 = 20\n5 × 2 = 10\nPaso 2: División final.\n20 ÷ 10 = 2"
    },
    {
      id: 16,
      pregunta: "4² ÷ 8 + 3",
      opciones: { a: "5", b: "2", c: "11" },
      correcta: "a",
      explicacion: "Paso 1: Resolver la potencia.\n4² = 16\nPaso 2: División.\n16 ÷ 8 = 2\nPaso 3: Suma final.\n2 + 3 = 5"
    },
    {
      id: 17,
      pregunta: "10 + √25 × 2",
      opciones: { a: "20", b: "30", c: "15" },
      correcta: "a",
      explicacion: "Paso 1: Resolver la raíz cuadrada.\n√25 = 5\nPaso 2: Multiplicación.\n5 × 2 = 10\nPaso 3: Suma final.\n10 + 10 = 20"
    },
    {
      id: 18,
      pregunta: "3 × 4 + 12 ÷ 4",
      opciones: { a: "15", b: "6", c: "18" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicación y división primero.\n3 × 4 = 12\n12 ÷ 4 = 3\nPaso 2: Suma final.\n12 + 3 = 15"
    },
    {
      id: 19,
      pregunta: "9 − (3 + 2) + 8",
      opciones: { a: "12", b: "14", c: "-4" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis.\n3 + 2 = 5\nPaso 2: Resta y suma de izquierda a derecha.\n9 − 5 = 4\n4 + 8 = 12"
    },
    {
      id: 20,
      pregunta: "100 ÷ 10 ÷ 2",
      opciones: { a: "5", b: "20", c: "1" },
      correcta: "a",
      explicacion: "Paso 1: Solo divisiones, se opera de izquierda a derecha.\n100 ÷ 10 = 10\nPaso 2: División final.\n10 ÷ 2 = 5"
    },
    {
      id: 21,
      pregunta: "2 × [5 + (1 × 3)]",
      opciones: { a: "16", b: "13", c: "11" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis interno.\n1 × 3 = 3\nPaso 2: Resolver el corchete.\n5 + 3 = 8\nPaso 3: Multiplicación final.\n2 × 8 = 16"
    },
    {
      id: 22,
      pregunta: "40 ÷ (4² − 6)",
      opciones: { a: "4", b: "2", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: Resolver la potencia dentro del paréntesis.\n4² = 16\nPaso 2: Resta del paréntesis.\n16 − 6 = 10\nPaso 3: División final.\n40 ÷ 10 = 4"
    },
    {
      id: 23,
      pregunta: "15 + 5 × 2 − 8 ÷ 4",
      opciones: { a: "23", b: "8", c: "25" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicación y división primero.\n5 × 2 = 10\n8 ÷ 4 = 2\nPaso 2: Suma y resta.\n15 + 10 = 25\n25 − 2 = 23"
    },
    {
      id: 24,
      pregunta: "(2 + 3)² − 5 × 4",
      opciones: { a: "5", b: "80", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis.\n2 + 3 = 5\nPaso 2: Potencia.\n5² = 25\nPaso 3: Multiplicación.\n5 × 4 = 20\nPaso 4: Resta final.\n25 − 20 = 5"
    },
    {
      id: 25,
      pregunta: "√16 + 3² × 2",
      opciones: { a: "22", b: "26", c: "14" },
      correcta: "a",
      explicacion: "Paso 1: Raíz y potencia.\n√16 = 4\n3² = 9\nPaso 2: Multiplicación.\n9 × 2 = 18\nPaso 3: Suma final.\n4 + 18 = 22"
    },
    {
      id: 26,
      pregunta: "10 × (2 + 3) ÷ 2",
      opciones: { a: "25", b: "10", c: "15" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis.\n2 + 3 = 5\nPaso 2: Multiplicación y división de izquierda a derecha.\n10 × 5 = 50\n50 ÷ 2 = 25"
    },
    {
      id: 27,
      pregunta: "2⁴ ÷ (2 × 4)",
      opciones: { a: "2", b: "8", c: "1" },
      correcta: "a",
      explicacion: "Paso 1: Potencia y paréntesis.\n2⁴ = 16\n2 × 4 = 8\nPaso 2: División final.\n16 ÷ 8 = 2"
    },
    {
      id: 28,
      pregunta: "6 + 6 ÷ 6 × 6 − 6",
      opciones: { a: "6", b: "0", c: "36" },
      correcta: "a",
      explicacion: "Paso 1: División y multiplicación de izquierda a derecha.\n6 ÷ 6 = 1\n1 × 6 = 6\nPaso 2: Suma y resta.\n6 + 6 = 12\n12 − 6 = 6"
    },
    {
      id: 29,
      pregunta: "(10 − 8)³ + 5",
      opciones: { a: "13", b: "11", c: "1" },
      correcta: "a",
      explicacion: "Paso 1: Resolver el paréntesis.\n10 − 8 = 2\nPaso 2: Potencia.\n2³ = 8\nPaso 3: Suma final.\n8 + 5 = 13"
    },
    {
      id: 30,
      pregunta: "√64 ÷ 2 + 7",
      opciones: { a: "11", b: "7.5", c: "39" },
      correcta: "a",
      explicacion: "Paso 1: Raíz cuadrada.\n√64 = 8\nPaso 2: División.\n8 ÷ 2 = 4\nPaso 3: Suma final.\n4 + 7 = 11"
    },
    {
      id: 31,
      pregunta: "3 × [2 + (5 − 1) × 2]",
      opciones: { a: "30", b: "18", c: "36" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis interno.\n5 − 1 = 4\nPaso 2: Multiplicación dentro del corchete.\n4 × 2 = 8\nPaso 3: Suma del corchete.\n2 + 8 = 10\nPaso 4: Multiplicación final.\n3 × 10 = 30"
    },
    {
      id: 32,
      pregunta: "10² ÷ (25 − 5)",
      opciones: { a: "5", b: "0", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: Potencia y paréntesis.\n10² = 100\n25 − 5 = 20\nPaso 2: División final.\n100 ÷ 20 = 5"
    },
    {
      id: 33,
      pregunta: "2 + 3 × 4²",
      opciones: { a: "50", b: "80", c: "146" },
      correcta: "a",
      explicacion: "Paso 1: Potencia.\n4² = 16\nPaso 2: Multiplicación.\n3 × 16 = 48\nPaso 3: Suma final.\n2 + 48 = 50"
    },
    {
      id: 34,
      pregunta: "4 × (3 + 2) − √9",
      opciones: { a: "17", b: "11", c: "15" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis y raíz.\n3 + 2 = 5\n√9 = 3\nPaso 2: Multiplicación.\n4 × 5 = 20\nPaso 3: Resta final.\n20 − 3 = 17"
    },
    {
      id: 35,
      pregunta: "(5² − 5) ÷ 4",
      opciones: { a: "5", b: "0", c: "6" },
      correcta: "a",
      explicacion: "Paso 1: Potencia dentro del paréntesis.\n5² = 25\nPaso 2: Resta del paréntesis.\n25 − 5 = 20\nPaso 3: División final.\n20 ÷ 4 = 5"
    },
    {
      id: 36,
      pregunta: "7 × 2 + 8 ÷ 2 − 3",
      opciones: { a: "15", b: "8", c: "18" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicación y división.\n7 × 2 = 14\n8 ÷ 2 = 4\nPaso 2: Suma y resta.\n14 + 4 = 18\n18 − 3 = 15"
    },
    {
      id: 37,
      pregunta: "2⁵ − (10 + 5)",
      opciones: { a: "17", b: "-5", c: "25" },
      correcta: "a",
      explicacion: "Paso 1: Potencia y paréntesis.\n2⁵ = 32\n10 + 5 = 15\nPaso 2: Resta final.\n32 − 15 = 17"
    },
    {
      id: 38,
      pregunta: "100 ÷ [5 × (2 + 2)]",
      opciones: { a: "5", b: "80", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis interno.\n2 + 2 = 4\nPaso 2: Corchete.\n5 × 4 = 20\nPaso 3: División final.\n100 ÷ 20 = 5"
    },
    {
      id: 39,
      pregunta: "√100 − 2³ + 1",
      opciones: { a: "3", b: "1", c: "5" },
      correcta: "a",
      explicacion: "Paso 1: Raíz y potencia.\n√100 = 10\n2³ = 8\nPaso 2: Resta y suma.\n10 − 8 = 2\n2 + 1 = 3"
    },
    {
      id: 40,
      pregunta: "4 × 3 ÷ 2 + 1",
      opciones: { a: "7", b: "5", c: "3" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicación y división de izquierda a derecha.\n4 × 3 = 12\n12 ÷ 2 = 6\nPaso 2: Suma final.\n6 + 1 = 7"
    },
    {
      id: 41,
      pregunta: "[(2 + 4) × 2] − 3²",
      opciones: { a: "3", b: "15", c: "21" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis interno.\n2 + 4 = 6\nPaso 2: Corchete.\n6 × 2 = 12\nPaso 3: Potencia.\n3² = 9\nPaso 4: Resta final.\n12 − 9 = 3"
    },
    {
      id: 42,
      pregunta: "50 ÷ 2 + (6 − 2)²",
      opciones: { a: "41", b: "33", c: "100" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis.\n6 − 2 = 4\nPaso 2: Potencia y división.\n4² = 16\n50 ÷ 2 = 25\nPaso 3: Suma final.\n25 + 16 = 41"
    },
    {
      id: 43,
      pregunta: "3 × 2³ − (5 + 1)",
      opciones: { a: "18", b: "12", c: "24" },
      correcta: "a",
      explicacion: "Paso 1: Potencia y paréntesis.\n2³ = 8\n5 + 1 = 6\nPaso 2: Multiplicación.\n3 × 8 = 24\nPaso 3: Resta final.\n24 − 6 = 18"
    },
    {
      id: 44,
      pregunta: "√49 + 5 × (10 − 8)",
      opciones: { a: "17", b: "24", c: "14" },
      correcta: "a",
      explicacion: "Paso 1: Raíz y paréntesis.\n√49 = 7\n10 − 8 = 2\nPaso 2: Multiplicación.\n5 × 2 = 10\nPaso 3: Suma final.\n7 + 10 = 17"
    },
    {
      id: 45,
      pregunta: "15 ÷ 3 + 4 × 2²",
      opciones: { a: "21", b: "36", c: "41" },
      correcta: "a",
      explicacion: "Paso 1: Potencia.\n2² = 4\nPaso 2: División y multiplicación.\n15 ÷ 3 = 5\n4 × 4 = 16\nPaso 3: Suma final.\n5 + 16 = 21"
    },
    {
      id: 46,
      pregunta: "4 × [10 ÷ (2 + 3)]",
      opciones: { a: "8", b: "20", c: "2" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis interno.\n2 + 3 = 5\nPaso 2: Corchete.\n10 ÷ 5 = 2\nPaso 3: Multiplicación final.\n4 × 2 = 8"
    },
    {
      id: 47,
      pregunta: "2² × 3² − 10",
      opciones: { a: "26", b: "20", c: "14" },
      correcta: "a",
      explicacion: "Paso 1: Potencias.\n2² = 4\n3² = 9\nPaso 2: Multiplicación.\n4 × 9 = 36\nPaso 3: Resta final.\n36 − 10 = 26"
    },
    {
      id: 48,
      pregunta: "(12 + 8) ÷ √25 × 2",
      opciones: { a: "8", b: "2", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis y raíz.\n12 + 8 = 20\n√25 = 5\nPaso 2: División y multiplicación de izquierda a derecha.\n20 ÷ 5 = 4\n4 × 2 = 8"
    },
    {
      id: 49,
      pregunta: "100 − [2 × (10 − 5)²]",
      opciones: { a: "50", b: "0", c: "75" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis interno.\n10 − 5 = 5\nPaso 2: Potencia.\n5² = 25\nPaso 3: Corchete.\n2 × 25 = 50\nPaso 4: Resta final.\n100 − 50 = 50"
    },
    {
      id: 50,
      pregunta: "1 + 1 × 1 ÷ 1 − 1",
      opciones: { a: "1", b: "0", c: "2" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicación y división de izquierda a derecha.\n1 × 1 = 1\n1 ÷ 1 = 1\nPaso 2: Suma y resta.\n1 + 1 = 2\n2 − 1 = 1"
    }
  ]
  ,
  leyes: [
    {
      id: 1,
      pregunta: "(−4) × (2)",
      opciones: { a: "−8", b: "8", c: "−2" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (− × +) = negativo.\nPaso 2: 4 × 2 = 8.\nResultado: −8"
    },
    {
      id: 2,
      pregunta: "(−6) × (−3)",
      opciones: { a: "18", b: "−18", c: "−9" },
      correcta: "a",
      explicacion: "Paso 1: Signos iguales (− × −) = positivo.\nPaso 2: 6 × 3 = 18.\nResultado: 18"
    },
    {
      id: 3,
      pregunta: "(10) ÷ (−2)",
      opciones: { a: "−5", b: "5", c: "8" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (+ ÷ −) = negativo.\nPaso 2: 10 ÷ 2 = 5.\nResultado: −5"
    },
    {
      id: 4,
      pregunta: "(−15) ÷ (−3)",
      opciones: { a: "5", b: "−5", c: "−18" },
      correcta: "a",
      explicacion: "Paso 1: Signos iguales (− ÷ −) = positivo.\nPaso 2: 15 ÷ 3 = 5.\nResultado: 5"
    },
    {
      id: 5,
      pregunta: "0 × (−7)",
      opciones: { a: "0", b: "−7", c: "7" },
      correcta: "a",
      explicacion: "Regla del cero: Cualquier número multiplicado por cero siempre es cero.\nResultado: 0"
    },
    {
      id: 6,
      pregunta: "(−1) × (−1)",
      opciones: { a: "1", b: "−1", c: "−2" },
      correcta: "a",
      explicacion: "Paso 1: Signos iguales (− × −) = positivo.\nPaso 2: 1 × 1 = 1.\nResultado: 1"
    },
    {
      id: 7,
      pregunta: "12 ÷ (−4)",
      opciones: { a: "−3", b: "3", c: "−8" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (+ ÷ −) = negativo.\nPaso 2: 12 ÷ 4 = 3.\nResultado: −3"
    },
    {
      id: 8,
      pregunta: "(−8) ÷ (8)",
      opciones: { a: "−1", b: "1", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (− ÷ +) = negativo.\nPaso 2: 8 ÷ 8 = 1.\nResultado: −1"
    },
    {
      id: 9,
      pregunta: "(−5) × (0)",
      opciones: { a: "0", b: "−5", c: "5" },
      correcta: "a",
      explicacion: "Regla del cero: La multiplicación por cero anula el valor y el signo.\nResultado: 0"
    },
    {
      id: 10,
      pregunta: "(−9) × (−1)",
      opciones: { a: "9", b: "−9", c: "−10" },
      correcta: "a",
      explicacion: "Paso 1: Signos iguales (− × −) = positivo.\nPaso 2: 9 × 1 = 9.\nResultado: 9"
    },
    {
      id: 11,
      pregunta: "(20) ÷ (−5)",
      opciones: { a: "−4", b: "4", c: "−15" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (+ ÷ −) = negativo.\nPaso 2: 20 ÷ 5 = 4.\nResultado: −4"
    },
    {
      id: 12,
      pregunta: "(−3) × (7)",
      opciones: { a: "−21", b: "21", c: "4" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (− × +) = negativo.\nPaso 2: 3 × 7 = 21.\nResultado: −21"
    },
    {
      id: 13,
      pregunta: "(−48) ÷ (−6)",
      opciones: { a: "8", b: "−8", c: "−54" },
      correcta: "a",
      explicacion: "Paso 1: Signos iguales (− ÷ −) = positivo.\nPaso 2: 48 ÷ 6 = 8.\nResultado: 8"
    },
    {
      id: 14,
      pregunta: "(−2) × (−2)",
      opciones: { a: "4", b: "−4", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: Signos iguales (− × −) = positivo.\nPaso 2: 2 × 2 = 4.\nResultado: 4"
    },
    {
      id: 15,
      pregunta: "(100) ÷ (−10)",
      opciones: { a: "−10", b: "10", c: "−90" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes (+ ÷ −) = negativo.\nPaso 2: 100 ÷ 10 = 10.\nResultado: −10"
    },
    {
      id: 16,
      pregunta: "(−2) × (−3) × (−2)",
      opciones: { a: "−12", b: "12", c: "−7" },
      correcta: "a",
      explicacion: "Paso 1: 3 signos negativos (impar) = negativo.\nPaso 2: 2 × 3 × 2 = 12.\nResultado: −12"
    },
    {
      id: 17,
      pregunta: "(−1) × (−1) × (−1) × (−1)",
      opciones: { a: "1", b: "−1", c: "−4" },
      correcta: "a",
      explicacion: "Paso 1: 4 signos negativos (par) = positivo.\nPaso 2: 1 × 1 × 1 × 1 = 1.\nResultado: 1"
    },
    {
      id: 18,
      pregunta: "(−5) × (2) × (−1)",
      opciones: { a: "10", b: "−10", c: "−4" },
      correcta: "a",
      explicacion: "Paso 1: 2 signos negativos (par) = positivo.\nPaso 2: 5 × 2 × 1 = 10.\nResultado: 10"
    },
    {
      id: 19,
      pregunta: "(4) × (−1) × (−3)",
      opciones: { a: "12", b: "−12", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: 2 signos negativos (par) = positivo.\nPaso 2: 4 × 1 × 3 = 12.\nResultado: 12"
    },
    {
      id: 20,
      pregunta: "(−10) × (−2) × (0)",
      opciones: { a: "0", b: "20", c: "−20" },
      correcta: "a",
      explicacion: "Regla del cero: La presencia de un factor cero anula toda la multiplicación.\nResultado: 0"
    },
    {
      id: 21,
      pregunta: "(−3) × (−3) × (−3)",
      opciones: { a: "−27", b: "27", c: "−9" },
      correcta: "a",
      explicacion: "Paso 1: 3 signos negativos (impar) = negativo.\nPaso 2: 3 × 3 × 3 = 27.\nResultado: −27"
    },
    {
      id: 22,
      pregunta: "(−2) × (2) × (−2) × (2)",
      opciones: { a: "16", b: "−16", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: 2 signos negativos (par) = positivo.\nPaso 2: 2 × 2 × 2 × 2 = 16.\nResultado: 16"
    },
    {
      id: 23,
      pregunta: "(−1) × (5) × (−2)",
      opciones: { a: "10", b: "−10", c: "7" },
      correcta: "a",
      explicacion: "Paso 1: 2 signos negativos (par) = positivo.\nPaso 2: 1 × 5 × 2 = 10.\nResultado: 10"
    },
    {
      id: 24,
      pregunta: "(−4) × (−1) × (−1) × (2)",
      opciones: { a: "−8", b: "8", c: "−4" },
      correcta: "a",
      explicacion: "Paso 1: 3 signos negativos (impar) = negativo.\nPaso 2: 4 × 1 × 1 × 2 = 8.\nResultado: −8"
    },
    {
      id: 25,
      pregunta: "(−10) ÷ (−2) × (−3)",
      opciones: { a: "−15", b: "15", c: "−60" },
      correcta: "a",
      explicacion: "Paso 1: De izquierda a derecha: (−10) ÷ (−2) = 5.\nPaso 2: 5 × (−3) = −15.\nResultado: −15"
    },
    {
      id: 26,
      pregunta: "−(−5)",
      opciones: { a: "5", b: "−5", c: "0" },
      correcta: "a",
      explicacion: "Eliminar paréntesis: (−) × (−) = (+).\nResultado: 5"
    },
    {
      id: 27,
      pregunta: "+(−8)",
      opciones: { a: "−8", b: "8", c: "0" },
      correcta: "a",
      explicacion: "Eliminar paréntesis: (+) × (−) = (−).\nResultado: −8"
    },
    {
      id: 28,
      pregunta: "−(−3 × 2)",
      opciones: { a: "6", b: "−6", c: "1" },
      correcta: "a",
      explicacion: "Paso 1: Interior: (−3) × 2 = −6.\nPaso 2: Signo exterior: −(−6) = 6.\nResultado: 6"
    },
    {
      id: 29,
      pregunta: "−(−4) × (−2)",
      opciones: { a: "−8", b: "8", c: "−10" },
      correcta: "a",
      explicacion: "Paso 1: −(−4) = 4.\nPaso 2: 4 × (−2) = −8.\nResultado: −8"
    },
    {
      id: 30,
      pregunta: "(−2) × −(−3)",
      opciones: { a: "−6", b: "6", c: "1" },
      correcta: "a",
      explicacion: "Paso 1: −(−3) = 3.\nPaso 2: (−2) × 3 = −6.\nResultado: −6"
    },
    {
      id: 31,
      pregunta: "−(−10 ÷ −2)",
      opciones: { a: "−5", b: "5", c: "−12" },
      correcta: "a",
      explicacion: "Paso 1: Interior: (−10) ÷ (−2) = 5.\nPaso 2: Signo exterior: −(5) = −5.\nResultado: −5"
    },
    {
      id: 32,
      pregunta: "(−1) × [−(−4)]",
      opciones: { a: "−4", b: "4", c: "5" },
      correcta: "a",
      explicacion: "Paso 1: Corchete: −(−4) = 4.\nPaso 2: (−1) × 4 = −4.\nResultado: −4"
    },
    {
      id: 33,
      pregunta: "−(5 − 7)",
      opciones: { a: "2", b: "−2", c: "−12" },
      correcta: "a",
      explicacion: "Paso 1: Interior: 5 − 7 = −2.\nPaso 2: Signo exterior: −(−2) = 2.\nResultado: 2"
    },
    {
      id: 34,
      pregunta: "(−3) × (−2 + 5)",
      opciones: { a: "−9", b: "9", c: "21" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: −2 + 5 = 3.\nPaso 2: (−3) × 3 = −9.\nResultado: −9"
    },
    {
      id: 35,
      pregunta: "−(−1 × −1 × −1)",
      opciones: { a: "1", b: "−1", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: Interior (3 negativos, impar): −1.\nPaso 2: −(−1) = 1.\nResultado: 1"
    },
    {
      id: 36,
      pregunta: "(−2)²",
      opciones: { a: "4", b: "−4", c: "−2" },
      correcta: "a",
      explicacion: "Paso 1: (−2) × (−2).\nPaso 2: Signos iguales = positivo. 2 × 2 = 4.\nResultado: 4"
    },
    {
      id: 37,
      pregunta: "(−2)³",
      opciones: { a: "−8", b: "8", c: "−6" },
      correcta: "a",
      explicacion: "Paso 1: (−2) × (−2) × (−2).\nPaso 2: 3 negativos (impar) = negativo. 2³ = 8.\nResultado: −8"
    },
    {
      id: 38,
      pregunta: "(−1)¹⁰",
      opciones: { a: "1", b: "−1", c: "10" },
      correcta: "a",
      explicacion: "Regla: Base negativa con exponente par = positivo.\nResultado: 1"
    },
    {
      id: 39,
      pregunta: "(−1)¹⁵",
      opciones: { a: "−1", b: "1", c: "−15" },
      correcta: "a",
      explicacion: "Regla: Base negativa con exponente impar = negativo.\nResultado: −1"
    },
    {
      id: 40,
      pregunta: "(−3)² + (−1)",
      opciones: { a: "8", b: "−10", c: "5" },
      correcta: "a",
      explicacion: "Paso 1: (−3)² = 9 (exponente par = positivo).\nPaso 2: 9 + (−1) = 8.\nResultado: 8"
    },
    {
      id: 41,
      pregunta: "(−5)²",
      opciones: { a: "25", b: "−25", c: "−10" },
      correcta: "a",
      explicacion: "Paso 1: (−5) × (−5).\nPaso 2: Exponente par anula el negativo. 5 × 5 = 25.\nResultado: 25"
    },
    {
      id: 42,
      pregunta: "−(4)²",
      opciones: { a: "−16", b: "16", c: "−8" },
      correcta: "a",
      explicacion: "Paso 1: Potencia primero: 4² = 16.\nPaso 2: El signo menos está fuera: −16.\nResultado: −16"
    },
    {
      id: 43,
      pregunta: "(−10)³",
      opciones: { a: "−1000", b: "1000", c: "−30" },
      correcta: "a",
      explicacion: "Paso 1: (−10) × (−10) × (−10).\nPaso 2: 3 negativos (impar) = negativo. 10³ = 1000.\nResultado: −1000"
    },
    {
      id: 44,
      pregunta: "(−4)² ÷ (−2)",
      opciones: { a: "−8", b: "8", c: "4" },
      correcta: "a",
      explicacion: "Paso 1: Potencia primero: (−4)² = 16.\nPaso 2: 16 ÷ (−2) = −8 (signos diferentes).\nResultado: −8"
    },
    {
      id: 45,
      pregunta: "(−2)⁴",
      opciones: { a: "16", b: "−16", c: "−8" },
      correcta: "a",
      explicacion: "Paso 1: (−2) multiplicado 4 veces.\nPaso 2: Exponente par = positivo. 2⁴ = 16.\nResultado: 16"
    },
    {
      id: 46,
      pregunta: "(−10) × (−2) + (−5)",
      opciones: { a: "15", b: "−25", c: "25" },
      correcta: "a",
      explicacion: "Paso 1: Multiplicar primero: (−10) × (−2) = 20.\nPaso 2: 20 + (−5) = 15.\nResultado: 15"
    },
    {
      id: 47,
      pregunta: "(−18) ÷ (2) − (−4)",
      opciones: { a: "−5", b: "−13", c: "13" },
      correcta: "a",
      explicacion: "Paso 1: División: (−18) ÷ 2 = −9.\nPaso 2: −9 − (−4) = −9 + 4 = −5.\nResultado: −5"
    },
    {
      id: 48,
      pregunta: "(−3) × (−4) ÷ (−2)",
      opciones: { a: "−6", b: "6", c: "−24" },
      correcta: "a",
      explicacion: "Paso 1: De izquierda a derecha: (−3) × (−4) = 12.\nPaso 2: 12 ÷ (−2) = −6.\nResultado: −6"
    },
    {
      id: 49,
      pregunta: "(−1)⁵ × (−5)²",
      opciones: { a: "−25", b: "25", c: "10" },
      correcta: "a",
      explicacion: "Paso 1: (−1)⁵ = −1 (impar). (−5)² = 25 (par).\nPaso 2: (−1) × 25 = −25.\nResultado: −25"
    },
    {
      id: 50,
      pregunta: "(−2) × (−2) × (−2) × (−2) × (−2)",
      opciones: { a: "−32", b: "32", c: "−10" },
      correcta: "a",
      explicacion: "Paso 1: 5 signos negativos (impar) = negativo.\nPaso 2: 2⁵ = 32.\nResultado: −32"
    }
  ],

  simplificacion: [
    {
      id: 1,
      pregunta: "2x + 3x",
      opciones: { a: "5x", b: "5x²", c: "6x" },
      correcta: "a",
      explicacion: "Paso 1: Misma variable x.\nPaso 2: Sumar coeficientes: 2 + 3 = 5.\nResultado: 5x"
    },
    {
      id: 2,
      pregunta: "7y − 4y",
      opciones: { a: "3y", b: "3", c: "11y" },
      correcta: "a",
      explicacion: "Paso 1: Misma variable y.\nPaso 2: Restar coeficientes: 7 − 4 = 3.\nResultado: 3y"
    },
    {
      id: 3,
      pregunta: "x + x + x",
      opciones: { a: "3x", b: "x³", c: "3" },
      correcta: "a",
      explicacion: "Paso 1: Cada x tiene coeficiente 1.\nPaso 2: 1 + 1 + 1 = 3.\nResultado: 3x"
    },
    {
      id: 4,
      pregunta: "10a − a",
      opciones: { a: "9a", b: "10", c: "11a" },
      correcta: "a",
      explicacion: "Paso 1: La a sola tiene coeficiente 1.\nPaso 2: 10 − 1 = 9.\nResultado: 9a"
    },
    {
      id: 5,
      pregunta: "5b + 2b − 3b",
      opciones: { a: "4b", b: "10b", c: "4" },
      correcta: "a",
      explicacion: "Paso 1: Operar coeficientes: 5 + 2 = 7.\nPaso 2: 7 − 3 = 4.\nResultado: 4b"
    },
    {
      id: 6,
      pregunta: "−3x − 2x",
      opciones: { a: "−5x", b: "−x", c: "5x" },
      correcta: "a",
      explicacion: "Paso 1: Ambos negativos, se suman sus valores.\nPaso 2: 3 + 2 = 5, con signo negativo.\nResultado: −5x"
    },
    {
      id: 7,
      pregunta: "8m − 8m",
      opciones: { a: "0", b: "0m", c: "16m" },
      correcta: "a",
      explicacion: "Paso 1: 8 − 8 = 0.\nPaso 2: Variable multiplicada por 0 desaparece.\nResultado: 0"
    },
    {
      id: 8,
      pregunta: "4x + 2x − x",
      opciones: { a: "5x", b: "6x", c: "5" },
      correcta: "a",
      explicacion: "Paso 1: 4 + 2 = 6.\nPaso 2: 6 − 1 = 5.\nResultado: 5x"
    },
    {
      id: 9,
      pregunta: "−x + 5x",
      opciones: { a: "4x", b: "6x", c: "−4x" },
      correcta: "a",
      explicacion: "Paso 1: Signos diferentes, restar: 5 − 1 = 4.\nPaso 2: El positivo es mayor, resultado positivo.\nResultado: 4x"
    },
    {
      id: 10,
      pregunta: "12z − 5z − 2z",
      opciones: { a: "5z", b: "9z", c: "19z" },
      correcta: "a",
      explicacion: "Paso 1: 12 − 5 = 7.\nPaso 2: 7 − 2 = 5.\nResultado: 5z"
    },
    {
      id: 11,
      pregunta: "2a + 2a + 2a",
      opciones: { a: "6a", b: "8a", c: "2a³" },
      correcta: "a",
      explicacion: "Paso 1: Sumar coeficientes: 2 + 2 + 2 = 6.\nResultado: 6a"
    },
    {
      id: 12,
      pregunta: "−4y + 4y",
      opciones: { a: "0", b: "−8y", c: "8y" },
      correcta: "a",
      explicacion: "Paso 1: Términos opuestos se cancelan.\nResultado: 0"
    },
    {
      id: 13,
      pregunta: "3x − 10x",
      opciones: { a: "−7x", b: "7x", c: "−13x" },
      correcta: "a",
      explicacion: "Paso 1: 10 − 3 = 7. El 10 es negativo y mayor.\nResultado: −7x"
    },
    {
      id: 14,
      pregunta: "1.5x + 2.5x",
      opciones: { a: "4x", b: "4", c: "3x" },
      correcta: "a",
      explicacion: "Paso 1: Sumar decimales: 1.5 + 2.5 = 4.\nResultado: 4x"
    },
    {
      id: 15,
      pregunta: "½x + ½x",
      opciones: { a: "x", b: "¼x", c: "½x" },
      correcta: "a",
      explicacion: "Paso 1: 0.5 + 0.5 = 1.\nResultado: x"
    },
    {
      id: 16,
      pregunta: "3x + 2y + 4x",
      opciones: { a: "7x + 2y", b: "9xy", c: "7x + 2y²" },
      correcta: "a",
      explicacion: "Paso 1: Agrupar x: 3x + 4x = 7x.\nPaso 2: La y se mantiene igual.\nResultado: 7x + 2y"
    },
    {
      id: 17,
      pregunta: "5a − 2b − 3a",
      opciones: { a: "2a − 2b", b: "0", c: "2a + 2b" },
      correcta: "a",
      explicacion: "Paso 1: Agrupar a: 5a − 3a = 2a.\nPaso 2: La b se mantiene: −2b.\nResultado: 2a − 2b"
    },
    {
      id: 18,
      pregunta: "x + y + x + y",
      opciones: { a: "2x + 2y", b: "2xy", c: "x² + y²" },
      correcta: "a",
      explicacion: "Paso 1: Sumar x: 1x + 1x = 2x.\nPaso 2: Sumar y: 1y + 1y = 2y.\nResultado: 2x + 2y"
    },
    {
      id: 19,
      pregunta: "10m + 5n − 2m − n",
      opciones: { a: "8m + 4n", b: "12m + 6n", c: "12mn" },
      correcta: "a",
      explicacion: "Paso 1: Agrupar m: 10 − 2 = 8m.\nPaso 2: Agrupar n: 5 − 1 = 4n.\nResultado: 8m + 4n"
    },
    {
      id: 20,
      pregunta: "4a + 3b − 4a",
      opciones: { a: "3b", b: "8a + 3b", c: "0" },
      correcta: "a",
      explicacion: "Paso 1: 4a − 4a = 0.\nPaso 2: Solo queda +3b.\nResultado: 3b"
    },
    {
      id: 21,
      pregunta: "−2x + 3y + 2x",
      opciones: { a: "3y", b: "−4x + 3y", c: "4x + 3y" },
      correcta: "a",
      explicacion: "Paso 1: −2x + 2x = 0.\nPaso 2: Solo queda 3y.\nResultado: 3y"
    },
    {
      id: 22,
      pregunta: "7x − 2y − 5x + 2y",
      opciones: { a: "2x", b: "12x + 4y", c: "2x − 4y" },
      correcta: "a",
      explicacion: "Paso 1: 7x − 5x = 2x.\nPaso 2: −2y + 2y = 0.\nResultado: 2x"
    },
    {
      id: 23,
      pregunta: "a + b − a − b",
      opciones: { a: "0", b: "2a + 2b", c: "ab" },
      correcta: "a",
      explicacion: "Paso 1: a − a = 0.\nPaso 2: b − b = 0.\nResultado: 0"
    },
    {
      id: 24,
      pregunta: "3x + 3x + 2y",
      opciones: { a: "6x + 2y", b: "8xy", c: "11x" },
      correcta: "a",
      explicacion: "Paso 1: 3x + 3x = 6x.\nPaso 2: El 2y permanece separado.\nResultado: 6x + 2y"
    },
    {
      id: 25,
      pregunta: "15x − 5y − 10x + 5y",
      opciones: { a: "5x", b: "25x − 10y", c: "5x + 10y" },
      correcta: "a",
      explicacion: "Paso 1: 15x − 10x = 5x.\nPaso 2: −5y + 5y = 0.\nResultado: 5x"
    },
    {
      id: 26,
      pregunta: "2x + y − x + 2y",
      opciones: { a: "x + 3y", b: "3x + 3y", c: "3xy" },
      correcta: "a",
      explicacion: "Paso 1: 2x − x = x.\nPaso 2: y + 2y = 3y.\nResultado: x + 3y"
    },
    {
      id: 27,
      pregunta: "−a − b − a − b",
      opciones: { a: "−2a − 2b", b: "0", c: "2a + 2b" },
      correcta: "a",
      explicacion: "Paso 1: −a − a = −2a.\nPaso 2: −b − b = −2b.\nResultado: −2a − 2b"
    },
    {
      id: 28,
      pregunta: "5m + n − m",
      opciones: { a: "4m + n", b: "6m + n", c: "5mn" },
      correcta: "a",
      explicacion: "Paso 1: 5m − m = 4m.\nPaso 2: La n se mantiene.\nResultado: 4m + n"
    },
    {
      id: 29,
      pregunta: "x + 2y + 3z − y",
      opciones: { a: "x + y + 3z", b: "x + 3y + 3z", c: "5xyz" },
      correcta: "a",
      explicacion: "Paso 1: 2y − y = y.\nPaso 2: x y 3z se quedan igual.\nResultado: x + y + 3z"
    },
    {
      id: 30,
      pregunta: "8a − 2b + b − 8a",
      opciones: { a: "−b", b: "b", c: "16a − b" },
      correcta: "a",
      explicacion: "Paso 1: 8a − 8a = 0.\nPaso 2: −2b + b = −b.\nResultado: −b"
    },
    {
      id: 31,
      pregunta: "x² + 2x²",
      opciones: { a: "3x²", b: "3x⁴", c: "x²" },
      correcta: "a",
      explicacion: "Paso 1: Misma parte literal x².\nPaso 2: 1 + 2 = 3.\nResultado: 3x²"
    },
    {
      id: 32,
      pregunta: "5y² − 3y²",
      opciones: { a: "2y²", b: "2", c: "2y⁰" },
      correcta: "a",
      explicacion: "Paso 1: Misma parte literal y².\nPaso 2: 5 − 3 = 2.\nResultado: 2y²"
    },
    {
      id: 33,
      pregunta: "x² + x",
      opciones: { a: "x² + x", b: "2x²", c: "x³" },
      correcta: "a",
      explicacion: "Paso 1: Los exponentes son diferentes (2 y 1), no son términos semejantes.\nNo se puede simplificar más.\nResultado: x² + x"
    },
    {
      id: 34,
      pregunta: "3a² + 2a − a²",
      opciones: { a: "2a² + 2a", b: "4a² + 2a", c: "4a³" },
      correcta: "a",
      explicacion: "Paso 1: Agrupar a²: 3a² − a² = 2a².\nPaso 2: El +2a se queda igual.\nResultado: 2a² + 2a"
    },
    {
      id: 35,
      pregunta: "10x³ − 7x³",
      opciones: { a: "3x³", b: "3x", c: "3" },
      correcta: "a",
      explicacion: "Paso 1: Misma parte literal x³.\nPaso 2: 10 − 7 = 3.\nResultado: 3x³"
    },
    {
      id: 36,
      pregunta: "y² + y² + y²",
      opciones: { a: "3y²", b: "y⁶", c: "3y⁶" },
      correcta: "a",
      explicacion: "Paso 1: Misma parte literal y².\nPaso 2: 1 + 1 + 1 = 3.\nResultado: 3y²"
    },
    {
      id: 37,
      pregunta: "4x² + 2x² − 6x²",
      opciones: { a: "0", b: "12x²", c: "2x²" },
      correcta: "a",
      explicacion: "Paso 1: 4 + 2 = 6.\nPaso 2: 6 − 6 = 0.\nResultado: 0"
    },
    {
      id: 38,
      pregunta: "a² + b² + a²",
      opciones: { a: "2a² + b²", b: "2a²b²", c: "3a²b²" },
      correcta: "a",
      explicacion: "Paso 1: a² + a² = 2a².\nPaso 2: El b² permanece.\nResultado: 2a² + b²"
    },
    {
      id: 39,
      pregunta: "2x² + 3x + x² − x",
      opciones: { a: "3x² + 2x", b: "5x²", c: "3x² + 4x" },
      correcta: "a",
      explicacion: "Paso 1: Agrupar x²: 2 + 1 = 3x².\nPaso 2: Agrupar x: 3 − 1 = 2x.\nResultado: 3x² + 2x"
    },
    {
      id: 40,
      pregunta: "5y³ − y³ + 2y²",
      opciones: { a: "4y³ + 2y²", b: "6y³", c: "4y²" },
      correcta: "a",
      explicacion: "Paso 1: 5y³ − y³ = 4y³.\nPaso 2: El +2y² permanece igual.\nResultado: 4y³ + 2y²"
    },
    {
      id: 41,
      pregunta: "x + (2x + x)",
      opciones: { a: "4x", b: "2x", c: "x + 2x²" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: 2x + x = 3x.\nPaso 2: x + 3x = 4x.\nResultado: 4x"
    },
    {
      id: 42,
      pregunta: "5x − (2x + x)",
      opciones: { a: "2x", b: "4x", c: "8x" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: 2x + x = 3x.\nPaso 2: 5x − 3x = 2x.\nResultado: 2x"
    },
    {
      id: 43,
      pregunta: "10a − (5a − 2a)",
      opciones: { a: "7a", b: "3a", c: "13a" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: 5a − 2a = 3a.\nPaso 2: 10a − 3a = 7a.\nResultado: 7a"
    },
    {
      id: 44,
      pregunta: "−(x + x) + 3x",
      opciones: { a: "x", b: "−x", c: "5x" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: x + x = 2x.\nPaso 2: −(2x) = −2x.\nPaso 3: −2x + 3x = x.\nResultado: x"
    },
    {
      id: 45,
      pregunta: "3y + (2y − y)",
      opciones: { a: "4y", b: "6y", c: "3y" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: 2y − y = y.\nPaso 2: 3y + y = 4y.\nResultado: 4y"
    },
    {
      id: 46,
      pregunta: "4x − (x − 2x)",
      opciones: { a: "5x", b: "x", c: "3x" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: x − 2x = −x.\nPaso 2: 4x − (−x) = 4x + x = 5x.\nResultado: 5x"
    },
    {
      id: 47,
      pregunta: "2a + [a + 2a]",
      opciones: { a: "5a", b: "3a", c: "2a³" },
      correcta: "a",
      explicacion: "Paso 1: Corchete: a + 2a = 3a.\nPaso 2: 2a + 3a = 5a.\nResultado: 5a"
    },
    {
      id: 48,
      pregunta: "−(a + b) + (a + b)",
      opciones: { a: "0", b: "2a + 2b", c: "−2a − 2b" },
      correcta: "a",
      explicacion: "Paso 1: Primer paréntesis: −a − b.\nPaso 2: Segundo: +a + b.\nPaso 3: −a + a = 0 y −b + b = 0.\nResultado: 0"
    },
    {
      id: 49,
      pregunta: "5x² − (2x² + x²)",
      opciones: { a: "2x²", b: "4x²", c: "8x²" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: 2x² + x² = 3x².\nPaso 2: 5x² − 3x² = 2x².\nResultado: 2x²"
    },
    {
      id: 50,
      pregunta: "10x − (5x + 2x) + x",
      opciones: { a: "4x", b: "6x", c: "18x" },
      correcta: "a",
      explicacion: "Paso 1: Paréntesis: 5x + 2x = 7x.\nPaso 2: 10x − 7x = 3x.\nPaso 3: 3x + x = 4x.\nResultado: 4x"
    }
  ],
  despejes: [
    { id: 1, pregunta: "x + 5 = 12", opciones: { a: "x = 7", b: "x = 17", c: "x = −7" }, correcta: "a", explicacion: "El 5 pasa restando al otro lado.\nx = 12 − 5\nResultado: x = 7" },
    { id: 2, pregunta: "x − 8 = 10", opciones: { a: "x = 18", b: "x = 2", c: "x = −18" }, correcta: "a", explicacion: "El 8 pasa sumando.\nx = 10 + 8\nResultado: x = 18" },
    { id: 3, pregunta: "3x = 15", opciones: { a: "x = 5", b: "x = 12", c: "x = 45" }, correcta: "a", explicacion: "El 3 pasa dividiendo.\nx = 15 ÷ 3\nResultado: x = 5" },
    { id: 4, pregunta: "4/x = 6", opciones: { a: "x = 24", b: "x = 1.5", c: "x = 10" }, correcta: "a", explicacion: "El 4 pasa multiplicando.\nx = 6 × 4\nResultado: x = 24" },
    { id: 5, pregunta: "2x + 4 = 10", opciones: { a: "x = 3", b: "x = 7", c: "x = 5" }, correcta: "a", explicacion: "Paso 1: 2x = 10 − 4 = 6\nPaso 2: x = 6 ÷ 2\nResultado: x = 3" },
    { id: 6, pregunta: "5x − 5 = 20", opciones: { a: "x = 5", b: "x = 3", c: "x = 25" }, correcta: "a", explicacion: "Paso 1: 5x = 20 + 5 = 25\nPaso 2: x = 25 ÷ 5\nResultado: x = 5" },
    { id: 7, pregunta: "4x + 12 = 4", opciones: { a: "x = −2", b: "x = 4", c: "x = 2" }, correcta: "a", explicacion: "Paso 1: 4x = 4 − 12 = −8\nPaso 2: x = −8 ÷ 4\nResultado: x = −2" },
    { id: 8, pregunta: "10 − x = 4", opciones: { a: "x = 6", b: "x = −6", c: "x = 14" }, correcta: "a", explicacion: "Mover x: 10 = 4 + x\nx = 10 − 4\nResultado: x = 6" },
    { id: 9, pregunta: "3x + 3 = 3", opciones: { a: "x = 0", b: "x = 1", c: "x = −1" }, correcta: "a", explicacion: "Paso 1: 3x = 3 − 3 = 0\nPaso 2: x = 0 ÷ 3\nResultado: x = 0" },
    { id: 10, pregunta: "2/x + 1 = 5", opciones: { a: "x = 8", b: "x = 12", c: "x = 3" }, correcta: "a", explicacion: "Paso 1: 2/x = 5 − 1 = 4\nPaso 2: x = 4 × 2\nResultado: x = 8" },
    { id: 11, pregunta: "7x = 0", opciones: { a: "x = 0", b: "x = −7", c: "No tiene solución" }, correcta: "a", explicacion: "x = 0 ÷ 7\nResultado: x = 0" },
    { id: 12, pregunta: "x + 10 = −5", opciones: { a: "x = −15", b: "x = 5", c: "x = −5" }, correcta: "a", explicacion: "x = −5 − 10\nResultado: x = −15" },
    { id: 13, pregunta: "2x − 10 = −2", opciones: { a: "x = 4", b: "x = −6", c: "x = 6" }, correcta: "a", explicacion: "Paso 1: 2x = −2 + 10 = 8\nPaso 2: x = 8 ÷ 2\nResultado: x = 4" },
    { id: 14, pregunta: "6x = 3", opciones: { a: "x = 0.5", b: "x = 2", c: "x = 18" }, correcta: "a", explicacion: "x = 3 ÷ 6\nResultado: x = 0.5" },
    { id: 15, pregunta: "x − 100 = 50", opciones: { a: "x = 150", b: "x = 50", c: "x = −50" }, correcta: "a", explicacion: "x = 50 + 100\nResultado: x = 150" },
    { id: 16, pregunta: "3x + 1 = 10", opciones: { a: "x = 3", b: "x = 4", c: "x = 9" }, correcta: "a", explicacion: "Paso 1: 3x = 10 − 1 = 9\nPaso 2: x = 9 ÷ 3\nResultado: x = 3" },
    { id: 17, pregunta: "5x = 5", opciones: { a: "x = 1", b: "x = 0", c: "x = 25" }, correcta: "a", explicacion: "x = 5 ÷ 5\nResultado: x = 1" },
    { id: 18, pregunta: "x/3 = 3", opciones: { a: "x = 9", b: "x = 1", c: "x = 6" }, correcta: "a", explicacion: "x = 3 × 3\nResultado: x = 9" },
    { id: 19, pregunta: "4x − 2 = 14", opciones: { a: "x = 4", b: "x = 3", c: "x = 16" }, correcta: "a", explicacion: "Paso 1: 4x = 14 + 2 = 16\nPaso 2: x = 16 ÷ 4\nResultado: x = 4" },
    { id: 20, pregunta: "2x + 2 = 2", opciones: { a: "x = 0", b: "x = 2", c: "x = −2" }, correcta: "a", explicacion: "Paso 1: 2x = 2 − 2 = 0\nPaso 2: x = 0 ÷ 2\nResultado: x = 0" },
    { id: 21, pregunta: "x + 1.5 = 4.5", opciones: { a: "x = 3", b: "x = 6", c: "x = 4" }, correcta: "a", explicacion: "x = 4.5 − 1.5\nResultado: x = 3" },
    { id: 22, pregunta: "8x = 64", opciones: { a: "x = 8", b: "x = 7", c: "x = 56" }, correcta: "a", explicacion: "x = 64 ÷ 8\nResultado: x = 8" },
    { id: 23, pregunta: "x − 12 = −12", opciones: { a: "x = 0", b: "x = −24", c: "x = 24" }, correcta: "a", explicacion: "x = −12 + 12\nResultado: x = 0" },
    { id: 24, pregunta: "9x + 9 = 90", opciones: { a: "x = 9", b: "x = 10", c: "x = 11" }, correcta: "a", explicacion: "Paso 1: 9x = 90 − 9 = 81\nPaso 2: x = 81 ÷ 9\nResultado: x = 9" },
    { id: 25, pregunta: "x/5 − 2 = 2", opciones: { a: "x = 20", b: "x = 0", c: "x = 10" }, correcta: "a", explicacion: "Paso 1: x/5 = 2 + 2 = 4\nPaso 2: x = 4 × 5\nResultado: x = 20" },
    { id: 26, pregunta: "2x + x = 9", opciones: { a: "x = 3", b: "x = 4.5", c: "x = 9" }, correcta: "a", explicacion: "Paso 1: 3x = 9\nPaso 2: x = 9 ÷ 3\nResultado: x = 3" },
    { id: 27, pregunta: "5x − 2x = 12", opciones: { a: "x = 4", b: "x = 6", c: "x = 3" }, correcta: "a", explicacion: "Paso 1: 3x = 12\nPaso 2: x = 12 ÷ 3\nResultado: x = 4" },
    { id: 28, pregunta: "x + 2x + 3x = 60", opciones: { a: "x = 10", b: "x = 20", c: "x = 6" }, correcta: "a", explicacion: "Paso 1: 6x = 60\nPaso 2: x = 60 ÷ 6\nResultado: x = 10" },
    { id: 29, pregunta: "10x − 8x = 20", opciones: { a: "x = 10", b: "x = 2", c: "x = 20" }, correcta: "a", explicacion: "Paso 1: 2x = 20\nPaso 2: x = 20 ÷ 2\nResultado: x = 10" },
    { id: 30, pregunta: "x + 5 = 2x", opciones: { a: "x = 5", b: "x = −5", c: "x = 2.5" }, correcta: "a", explicacion: "5 = 2x − x\nResultado: x = 5" },
    { id: 31, pregunta: "3x = 2x + 4", opciones: { a: "x = 4", b: "x = 2", c: "x = −4" }, correcta: "a", explicacion: "3x − 2x = 4\nResultado: x = 4" },
    { id: 32, pregunta: "5x − 10 = 3x", opciones: { a: "x = 5", b: "x = 10", c: "x = 2.5" }, correcta: "a", explicacion: "Paso 1: 5x − 3x = 10 → 2x = 10\nPaso 2: x = 10 ÷ 2\nResultado: x = 5" },
    { id: 33, pregunta: "4x = x + 15", opciones: { a: "x = 5", b: "x = 15", c: "x = 3" }, correcta: "a", explicacion: "Paso 1: 4x − x = 15 → 3x = 15\nPaso 2: x = 15 ÷ 3\nResultado: x = 5" },
    { id: 34, pregunta: "2x + 3 = x + 10", opciones: { a: "x = 7", b: "x = 13", c: "x = 3.5" }, correcta: "a", explicacion: "2x − x = 10 − 3\nResultado: x = 7" },
    { id: 35, pregunta: "6x − 4 = 2x + 12", opciones: { a: "x = 4", b: "x = 2", c: "x = 8" }, correcta: "a", explicacion: "Paso 1: 6x − 2x = 12 + 4 → 4x = 16\nPaso 2: x = 16 ÷ 4\nResultado: x = 4" },
    { id: 36, pregunta: "12x + 5 = 7x + 30", opciones: { a: "x = 5", b: "x = 7", c: "x = 25" }, correcta: "a", explicacion: "Paso 1: 12x − 7x = 30 − 5 → 5x = 25\nPaso 2: x = 25 ÷ 5\nResultado: x = 5" },
    { id: 37, pregunta: "x/4 = x/8 + 2", opciones: { a: "x = 16", b: "x = 8", c: "x = 4" }, correcta: "a", explicacion: "Paso 1: x/4 − x/8 = 2 → x/8 = 2\nPaso 2: x = 2 × 8\nResultado: x = 16" },
    { id: 38, pregunta: "3(x + 2) = 12", opciones: { a: "x = 2", b: "x = 4", c: "x = 10" }, correcta: "a", explicacion: "Paso 1: x + 2 = 12 ÷ 3 = 4\nPaso 2: x = 4 − 2\nResultado: x = 2" },
    { id: 39, pregunta: "2(x − 5) = 10", opciones: { a: "x = 10", b: "x = 5", c: "x = 0" }, correcta: "a", explicacion: "Paso 1: x − 5 = 10 ÷ 2 = 5\nPaso 2: x = 5 + 5\nResultado: x = 10" },
    { id: 40, pregunta: "5(x + 1) = 25", opciones: { a: "x = 4", b: "x = 5", c: "x = 6" }, correcta: "a", explicacion: "Paso 1: x + 1 = 25 ÷ 5 = 5\nPaso 2: x = 5 − 1\nResultado: x = 4" },
    { id: 41, pregunta: "x/2 + x/2 = 10", opciones: { a: "x = 10", b: "x = 20", c: "x = 5" }, correcta: "a", explicacion: "x/2 + x/2 = x\nResultado: x = 10" },
    { id: 42, pregunta: "4(x − 1) = 0", opciones: { a: "x = 1", b: "x = 0", c: "x = −1" }, correcta: "a", explicacion: "Paso 1: x − 1 = 0 ÷ 4 = 0\nPaso 2: x = 1\nResultado: x = 1" },
    { id: 43, pregunta: "x − 5 + 2 = 10", opciones: { a: "x = 13", b: "x = 7", c: "x = 17" }, correcta: "a", explicacion: "Paso 1: x − 3 = 10\nPaso 2: x = 10 + 3\nResultado: x = 13" },
    { id: 44, pregunta: "2x + 8 = 0", opciones: { a: "x = −4", b: "x = 4", c: "x = −8" }, correcta: "a", explicacion: "Paso 1: 2x = −8\nPaso 2: x = −8 ÷ 2\nResultado: x = −4" },
    { id: 45, pregunta: "3x − 9 = −9", opciones: { a: "x = 0", b: "x = −6", c: "x = 3" }, correcta: "a", explicacion: "Paso 1: 3x = −9 + 9 = 0\nPaso 2: x = 0\nResultado: x = 0" },
    { id: 46, pregunta: "x/10 = 10", opciones: { a: "x = 100", b: "x = 1", c: "x = 20" }, correcta: "a", explicacion: "x = 10 × 10\nResultado: x = 100" },
    { id: 47, pregunta: "7x − 7 = 0", opciones: { a: "x = 1", b: "x = 0", c: "x = 7" }, correcta: "a", explicacion: "Paso 1: 7x = 7\nPaso 2: x = 7 ÷ 7\nResultado: x = 1" },
    { id: 48, pregunta: "x + x + x + x = 40", opciones: { a: "x = 10", b: "x = 40", c: "x = 4" }, correcta: "a", explicacion: "Paso 1: 4x = 40\nPaso 2: x = 40 ÷ 4\nResultado: x = 10" },
    { id: 49, pregunta: "2x + 10 = 2x + 10", opciones: { a: "Infinitas soluciones", b: "x = 0", c: "No tiene solución" }, correcta: "a", explicacion: "Ambos lados son idénticos.\nCualquier valor de x satisface la ecuación.\nResultado: Infinitas soluciones" },
    { id: 50, pregunta: "x − 5 = 5 − x", opciones: { a: "x = 5", b: "x = 0", c: "x = 10" }, correcta: "a", explicacion: "Paso 1: x + x = 5 + 5 → 2x = 10\nPaso 2: x = 10 ÷ 2\nResultado: x = 5" }
  ],

  exponentes: [
    { id: 1, pregunta: "x³ · x²", opciones: { a: "x⁵", b: "x⁶", c: "x¹" }, correcta: "a", explicacion: "Bases iguales en multiplicación: sumar exponentes.\n3 + 2 = 5\nResultado: x⁵" },
    { id: 2, pregunta: "x⁸ / x²", opciones: { a: "x⁶", b: "x⁴", c: "x¹⁰" }, correcta: "a", explicacion: "Bases iguales en división: restar exponentes.\n8 − 2 = 6\nResultado: x⁶" },
    { id: 3, pregunta: "(a⁴)³", opciones: { a: "a¹²", b: "a⁷", c: "a⁶⁴" }, correcta: "a", explicacion: "Potencia de potencia: multiplicar exponentes.\n4 × 3 = 12\nResultado: a¹²" },
    { id: 4, pregunta: "y⁰ (y ≠ 0)", opciones: { a: "1", b: "0", c: "y" }, correcta: "a", explicacion: "Regla del exponente cero: cualquier base (≠0) elevada a 0 es 1.\nResultado: 1" },
    { id: 5, pregunta: "x⁻²", opciones: { a: "1/x²", b: "−x²", c: "−2x" }, correcta: "a", explicacion: "Exponente negativo: invertir la base.\nResultado: 1/x²" },
    { id: 6, pregunta: "m · m⁴", opciones: { a: "m⁵", b: "m⁴", c: "m¹" }, correcta: "a", explicacion: "La primera m tiene exponente 1 invisible.\n1 + 4 = 5\nResultado: m⁵" },
    { id: 7, pregunta: "(2x)³", opciones: { a: "8x³", b: "2x³", c: "6x³" }, correcta: "a", explicacion: "Potencia de un producto: elevar cada factor.\n2³ = 8, x³\nResultado: 8x³" },
    { id: 8, pregunta: "b¹⁰ / b¹⁰", opciones: { a: "1", b: "b", c: "0" }, correcta: "a", explicacion: "Paso 1: 10 − 10 = 0\nPaso 2: b⁰ = 1\nResultado: 1" },
    { id: 9, pregunta: "(x² · y³)²", opciones: { a: "x⁴y⁶", b: "x⁴y⁵", c: "x²y³" }, correcta: "a", explicacion: "Multiplicar cada exponente por el exterior.\nx^(2×2) = x⁴, y^(3×2) = y⁶\nResultado: x⁴y⁶" },
    { id: 10, pregunta: "10⁵ ÷ 10³", opciones: { a: "100", b: "10⁸", c: "2" }, correcta: "a", explicacion: "Paso 1: 5 − 3 = 2\nPaso 2: 10² = 100\nResultado: 100" },
    { id: 11, pregunta: "(x⁵)⁰", opciones: { a: "1", b: "x⁵", c: "0" }, correcta: "a", explicacion: "Paso 1: 5 × 0 = 0\nPaso 2: x⁰ = 1\nResultado: 1" },
    { id: 12, pregunta: "a² · a · a³", opciones: { a: "a⁶", b: "a⁵", c: "a³" }, correcta: "a", explicacion: "Sumar todos los exponentes: 2 + 1 + 3 = 6\nResultado: a⁶" },
    { id: 13, pregunta: "(x/y)²", opciones: { a: "x²/y²", b: "x²/y", c: "x/y²" }, correcta: "a", explicacion: "Potencia de un cociente: elevar numerador y denominador.\nResultado: x²/y²" },
    { id: 14, pregunta: "4³ · 4⁻²", opciones: { a: "4", b: "4⁵", c: "1" }, correcta: "a", explicacion: "Sumar exponentes: 3 + (−2) = 1\n4¹ = 4\nResultado: 4" },
    { id: 15, pregunta: "(x³)⁴ · x²", opciones: { a: "x¹⁴", b: "x⁹", c: "x²⁴" }, correcta: "a", explicacion: "Paso 1: (x³)⁴ = x¹²\nPaso 2: x¹² · x² = x¹⁴\nResultado: x¹⁴" },
    { id: 16, pregunta: "z⁻⁵ · z⁵", opciones: { a: "1", b: "z¹⁰", c: "0" }, correcta: "a", explicacion: "Paso 1: −5 + 5 = 0\nPaso 2: z⁰ = 1\nResultado: 1" },
    { id: 17, pregunta: "x⁻³ / x⁻⁵", opciones: { a: "x²", b: "x⁻⁸", c: "x⁻²" }, correcta: "a", explicacion: "Restar exponentes: −3 − (−5) = −3 + 5 = 2\nResultado: x²" },
    { id: 18, pregunta: "(3a²)²", opciones: { a: "9a⁴", b: "6a⁴", c: "3a⁴" }, correcta: "a", explicacion: "Paso 1: 3² = 9\nPaso 2: (a²)² = a⁴\nResultado: 9a⁴" },
    { id: 19, pregunta: "1 / x⁻⁴", opciones: { a: "x⁴", b: "−x⁴", c: "1/x⁴" }, correcta: "a", explicacion: "Exponente negativo en denominador sube al numerador positivo.\nResultado: x⁴" },
    { id: 20, pregunta: "x² · y²", opciones: { a: "(xy)²", b: "x⁴y⁴", c: "xy⁴" }, correcta: "a", explicacion: "Bases distintas con mismo exponente se agrupan.\nResultado: (xy)²" },
    { id: 21, pregunta: "(x²)³ ÷ x⁴", opciones: { a: "x²", b: "x", c: "x¹⁰" }, correcta: "a", explicacion: "Paso 1: (x²)³ = x⁶\nPaso 2: x⁶ ÷ x⁴ = x²\nResultado: x²" },
    { id: 22, pregunta: "5² · 5⁰", opciones: { a: "25", b: "0", c: "1" }, correcta: "a", explicacion: "Paso 1: 2 + 0 = 2\nPaso 2: 5² = 25\nResultado: 25" },
    { id: 23, pregunta: "(a⁵ · a²) / a⁴", opciones: { a: "a³", b: "a⁷", c: "a¹¹" }, correcta: "a", explicacion: "Paso 1: a⁵ · a² = a⁷\nPaso 2: a⁷ / a⁴ = a³\nResultado: a³" },
    { id: 24, pregunta: "(−2)⁴", opciones: { a: "16", b: "−16", c: "−8" }, correcta: "a", explicacion: "Exponente par con base negativa = positivo.\n(−2)⁴ = 16\nResultado: 16" },
    { id: 25, pregunta: "(−3)³", opciones: { a: "−27", b: "27", c: "−9" }, correcta: "a", explicacion: "Exponente impar con base negativa = negativo.\n(−3)³ = −27\nResultado: −27" },
    { id: 26, pregunta: "(xy)⁰", opciones: { a: "1", b: "xy", c: "0" }, correcta: "a", explicacion: "Todo elevado a 0 es 1.\nResultado: 1" },
    { id: 27, pregunta: "x² / x⁻³", opciones: { a: "x⁵", b: "x⁻¹", c: "x" }, correcta: "a", explicacion: "Restar exponentes: 2 − (−3) = 2 + 3 = 5\nResultado: x⁵" },
    { id: 28, pregunta: "x⁴ · x⁻⁴", opciones: { a: "1", b: "x⁸", c: "0" }, correcta: "a", explicacion: "Paso 1: 4 + (−4) = 0\nPaso 2: x⁰ = 1\nResultado: 1" },
    { id: 29, pregunta: "(x²y)³", opciones: { a: "x⁶y³", b: "x⁵y³", c: "x⁶y" }, correcta: "a", explicacion: "Paso 1: x^(2×3) = x⁶\nPaso 2: y^(1×3) = y³\nResultado: x⁶y³" },
    { id: 30, pregunta: "1ⁿ", opciones: { a: "1", b: "n", c: "variable" }, correcta: "a", explicacion: "1 multiplicado por sí mismo cualquier cantidad de veces = 1.\nResultado: 1" },
    { id: 31, pregunta: "x⁴ / (x²)²", opciones: { a: "1", b: "x", c: "0" }, correcta: "a", explicacion: "Paso 1: (x²)² = x⁴\nPaso 2: x⁴ / x⁴ = 1\nResultado: 1" },
    { id: 32, pregunta: "aᵐ · aⁿ", opciones: { a: "aᵐ⁺ⁿ", b: "aᵐⁿ", c: "(2a)ᵐ⁺ⁿ" }, correcta: "a", explicacion: "Multiplicación de bases iguales: sumar exponentes.\nResultado: aᵐ⁺ⁿ" },
    { id: 33, pregunta: "aⁿ / aᵐ", opciones: { a: "aⁿ⁻ᵐ", b: "aᵐ/ⁿ", c: "aᵐ⁺ⁿ" }, correcta: "a", explicacion: "División de bases iguales: restar exponentes.\nResultado: aⁿ⁻ᵐ" },
    { id: 34, pregunta: "(ab)ⁿ", opciones: { a: "aⁿbⁿ", b: "abⁿ", c: "(ab)²ⁿ" }, correcta: "a", explicacion: "El exponente afecta a todos los factores.\nResultado: aⁿbⁿ" },
    { id: 35, pregunta: "(x²)⁴", opciones: { a: "x⁸", b: "x⁶", c: "x¹⁶" }, correcta: "a", explicacion: "Multiplicar exponentes: 2 × 4 = 8\nResultado: x⁸" },
    { id: 36, pregunta: "2² · 2³", opciones: { a: "32", b: "2⁶", c: "4⁵" }, correcta: "a", explicacion: "Paso 1: 2 + 3 = 5\nPaso 2: 2⁵ = 32\nResultado: 32" },
    { id: 37, pregunta: "x¹", opciones: { a: "x", b: "1", c: "0" }, correcta: "a", explicacion: "Cualquier base elevada a 1 es la misma base.\nResultado: x" },
    { id: 38, pregunta: "(x/5)²", opciones: { a: "x²/25", b: "x²/5", c: "x/25" }, correcta: "a", explicacion: "Paso 1: x² (numerador)\nPaso 2: 5² = 25 (denominador)\nResultado: x²/25" },
    { id: 39, pregunta: "x⁵ · x⁻³ · x", opciones: { a: "x³", b: "x²", c: "x⁹" }, correcta: "a", explicacion: "Sumar exponentes: 5 + (−3) + 1 = 3\nResultado: x³" },
    { id: 40, pregunta: "(1/2)⁻¹", opciones: { a: "2", b: "1/2", c: "−2" }, correcta: "a", explicacion: "Invertir la fracción: 2/1 = 2\nResultado: 2" },
    { id: 41, pregunta: "(x⁻¹)⁻¹", opciones: { a: "x", b: "x⁻²", c: "1/x" }, correcta: "a", explicacion: "Multiplicar exponentes: (−1) × (−1) = 1\nx¹ = x\nResultado: x" },
    { id: 42, pregunta: "x⁷ ÷ x⁷", opciones: { a: "1", b: "x", c: "0" }, correcta: "a", explicacion: "Paso 1: 7 − 7 = 0\nPaso 2: x⁰ = 1\nResultado: 1" },
    { id: 43, pregunta: "(2²)³", opciones: { a: "64", b: "2⁵", c: "32" }, correcta: "a", explicacion: "Paso 1: 2 × 3 = 6\nPaso 2: 2⁶ = 64\nResultado: 64" },
    { id: 44, pregunta: "x³y² · x²y", opciones: { a: "x⁵y³", b: "x⁶y²", c: "(xy)⁵" }, correcta: "a", explicacion: "Paso 1: x: 3 + 2 = 5\nPaso 2: y: 2 + 1 = 3\nResultado: x⁵y³" },
    { id: 45, pregunta: "(x⁰ · y²)³", opciones: { a: "y⁶", b: "x³y⁶", c: "1" }, correcta: "a", explicacion: "Paso 1: x⁰ = 1, queda (y²)³\nPaso 2: 2 × 3 = 6\nResultado: y⁶" },
    { id: 46, pregunta: "10⁻¹", opciones: { a: "0.1", b: "−10", c: "1" }, correcta: "a", explicacion: "Invertir: 1/10 = 0.1\nResultado: 0.1" },
    { id: 47, pregunta: "(x²y²) / (x⁴y²)", opciones: { a: "x⁻²", b: "x²y", c: "1" }, correcta: "a", explicacion: "Paso 1: x: 2 − 4 = −2\nPaso 2: y: 2 − 2 = 0 → desaparece\nResultado: x⁻²" },
    { id: 48, pregunta: "(a⁻²)²", opciones: { a: "1/a⁴", b: "a⁰", c: "a⁴" }, correcta: "a", explicacion: "Paso 1: −2 × 2 = −4\nPaso 2: a⁻⁴ = 1/a⁴\nResultado: 1/a⁴" },
    { id: 49, pregunta: "x² · x³ ÷ x⁵", opciones: { a: "1", b: "x", c: "x¹⁰" }, correcta: "a", explicacion: "Paso 1: 2 + 3 = 5\nPaso 2: 5 − 5 = 0 → x⁰ = 1\nResultado: 1" },
    { id: 50, pregunta: "(x²/x)³", opciones: { a: "x³", b: "x⁶", c: "x" }, correcta: "a", explicacion: "Paso 1: x²/x = x\nPaso 2: x³\nResultado: x³" }
  ],

  productos: [
    { id: 1, pregunta: "(x + 2)²", opciones: { a: "x² + 4x + 4", b: "x² + 4", c: "x² + 2x + 4" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: 2(x)(2) = 4x\nPaso 3: 2² = 4\nResultado: x² + 4x + 4" },
    { id: 2, pregunta: "(x − 5)²", opciones: { a: "x² − 10x + 25", b: "x² − 25", c: "x² + 10x + 25" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: 2(x)(−5) = −10x\nPaso 3: (−5)² = 25\nResultado: x² − 10x + 25" },
    { id: 3, pregunta: "(x + 4)(x − 4)", opciones: { a: "x² − 16", b: "x² + 16", c: "x² − 8" }, correcta: "a", explicacion: "Binomios conjugados: cuadrado del primero menos cuadrado del segundo.\nx² − 4² = x² − 16\nResultado: x² − 16" },
    { id: 4, pregunta: "(2x + 1)²", opciones: { a: "4x² + 4x + 1", b: "2x² + 4x + 1", c: "4x² + 1" }, correcta: "a", explicacion: "Paso 1: (2x)² = 4x²\nPaso 2: 2(2x)(1) = 4x\nPaso 3: 1² = 1\nResultado: 4x² + 4x + 1" },
    { id: 5, pregunta: "(x + 3)(x + 5)", opciones: { a: "x² + 8x + 15", b: "x² + 15", c: "x² + 8x + 8" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: (3+5)x = 8x\nPaso 3: 3×5 = 15\nResultado: x² + 8x + 15" },
    { id: 6, pregunta: "(3a − 2)²", opciones: { a: "9a² − 12a + 4", b: "9a² − 4", c: "6a² − 12a + 4" }, correcta: "a", explicacion: "Paso 1: (3a)² = 9a²\nPaso 2: 2(3a)(−2) = −12a\nPaso 3: (−2)² = 4\nResultado: 9a² − 12a + 4" },
    { id: 7, pregunta: "(2x + 3y)(2x − 3y)", opciones: { a: "4x² − 9y²", b: "4x² + 9y²", c: "2x² − 3y²" }, correcta: "a", explicacion: "Binomios conjugados.\n(2x)² − (3y)² = 4x² − 9y²\nResultado: 4x² − 9y²" },
    { id: 8, pregunta: "(x + 1)²", opciones: { a: "x² + 2x + 1", b: "x² + 1", c: "x² + x + 1" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: 2(x)(1) = 2x\nPaso 3: 1\nResultado: x² + 2x + 1" },
    { id: 9, pregunta: "(m − 7)(m + 7)", opciones: { a: "m² − 49", b: "m² + 49", c: "m² − 14" }, correcta: "a", explicacion: "Binomios conjugados: m² − 7² = m² − 49\nResultado: m² − 49" },
    { id: 10, pregunta: "(x − 2)(x − 4)", opciones: { a: "x² − 6x + 8", b: "x² + 6x + 8", c: "x² − 6x − 8" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: (−2−4)x = −6x\nPaso 3: (−2)(−4) = 8\nResultado: x² − 6x + 8" },
    { id: 11, pregunta: "(4y + 3)²", opciones: { a: "16y² + 24y + 9", b: "16y² + 9", c: "8y² + 24y + 9" }, correcta: "a", explicacion: "Paso 1: (4y)² = 16y²\nPaso 2: 2(4y)(3) = 24y\nPaso 3: 3² = 9\nResultado: 16y² + 24y + 9" },
    { id: 12, pregunta: "(5x − 1)(5x + 1)", opciones: { a: "25x² − 1", b: "25x² + 1", c: "10x² − 1" }, correcta: "a", explicacion: "(5x)² − 1² = 25x² − 1\nResultado: 25x² − 1" },
    { id: 13, pregunta: "(x + 10)²", opciones: { a: "x² + 20x + 100", b: "x² + 100", c: "x² + 10x + 100" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: 2(x)(10) = 20x\nPaso 3: 10² = 100\nResultado: x² + 20x + 100" },
    { id: 14, pregunta: "(2a + 5b)²", opciones: { a: "4a² + 20ab + 25b²", b: "4a² + 25b²", c: "4a² + 10ab + 25b²" }, correcta: "a", explicacion: "Paso 1: (2a)² = 4a²\nPaso 2: 2(2a)(5b) = 20ab\nPaso 3: (5b)² = 25b²\nResultado: 4a² + 20ab + 25b²" },
    { id: 15, pregunta: "(x − 1)(x + 8)", opciones: { a: "x² + 7x − 8", b: "x² − 7x − 8", c: "x² + 9x + 8" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: (−1+8)x = 7x\nPaso 3: (−1)(8) = −8\nResultado: x² + 7x − 8" },
    { id: 16, pregunta: "(x − y)²", opciones: { a: "x² − 2xy + y²", b: "x² − y²", c: "x² + 2xy + y²" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: 2(x)(−y) = −2xy\nPaso 3: (−y)² = y²\nResultado: x² − 2xy + y²" },
    { id: 17, pregunta: "(3x + 4)(3x − 4)", opciones: { a: "9x² − 16", b: "9x² + 16", c: "6x² − 8" }, correcta: "a", explicacion: "(3x)² − 4² = 9x² − 16\nResultado: 9x² − 16" },
    { id: 18, pregunta: "(2m − 3)²", opciones: { a: "4m² − 12m + 9", b: "4m² + 9", c: "4m² − 6m + 9" }, correcta: "a", explicacion: "Paso 1: (2m)² = 4m²\nPaso 2: 2(2m)(−3) = −12m\nPaso 3: 9\nResultado: 4m² − 12m + 9" },
    { id: 19, pregunta: "(a + b)(a − b)", opciones: { a: "a² − b²", b: "a² + b²", c: "(a − b)²" }, correcta: "a", explicacion: "Binomios conjugados: a² − b²\nResultado: a² − b²" },
    { id: 20, pregunta: "(x − 6)(x − 1)", opciones: { a: "x² − 7x + 6", b: "x² − 7x − 6", c: "x² + 7x + 6" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: (−6−1)x = −7x\nPaso 3: (−6)(−1) = 6\nResultado: x² − 7x + 6" },
    { id: 21, pregunta: "(10x + 2)²", opciones: { a: "100x² + 40x + 4", b: "100x² + 4", c: "20x² + 40x + 4" }, correcta: "a", explicacion: "Paso 1: (10x)² = 100x²\nPaso 2: 2(10x)(2) = 40x\nPaso 3: 4\nResultado: 100x² + 40x + 4" },
    { id: 22, pregunta: "(x + 0.5)(x − 0.5)", opciones: { a: "x² − 0.25", b: "x² − 0.5", c: "x² + 0.25" }, correcta: "a", explicacion: "x² − (0.5)² = x² − 0.25\nResultado: x² − 0.25" },
    { id: 23, pregunta: "(x − 11)²", opciones: { a: "x² − 22x + 121", b: "x² + 121", c: "x² − 11x + 121" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: 2(x)(−11) = −22x\nPaso 3: 121\nResultado: x² − 22x + 121" },
    { id: 24, pregunta: "(3x + 2y)²", opciones: { a: "9x² + 12xy + 4y²", b: "9x² + 4y²", c: "6x² + 12xy + 4y²" }, correcta: "a", explicacion: "Paso 1: 9x²\nPaso 2: 2(3x)(2y) = 12xy\nPaso 3: 4y²\nResultado: 9x² + 12xy + 4y²" },
    { id: 25, pregunta: "(x + 9)(x − 2)", opciones: { a: "x² + 7x − 18", b: "x² − 7x − 18", c: "x² + 11x + 18" }, correcta: "a", explicacion: "Paso 1: x²\nPaso 2: (9−2)x = 7x\nPaso 3: (9)(−2) = −18\nResultado: x² + 7x − 18" }
  ],

  factorizacion: [
    { id: 1, pregunta: "x² − 9", opciones: { a: "(x + 3)(x − 3)", b: "(x − 3)²", c: "(x + 9)(x − 9)" }, correcta: "a", explicacion: "Diferencia de cuadrados.\nRaíces: x y 3\nResultado: (x + 3)(x − 3)" },
    { id: 2, pregunta: "5x + 10", opciones: { a: "5(x + 2)", b: "5(x + 10)", c: "x(5 + 10)" }, correcta: "a", explicacion: "MCD = 5\n5x/5 = x, 10/5 = 2\nResultado: 5(x + 2)" },
    { id: 3, pregunta: "x² + 5x + 6", opciones: { a: "(x + 3)(x + 2)", b: "(x + 6)(x + 1)", c: "(x − 3)(x − 2)" }, correcta: "a", explicacion: "Buscar números que multiplicados den 6 y sumados 5.\n3 × 2 = 6, 3 + 2 = 5\nResultado: (x + 3)(x + 2)" },
    { id: 4, pregunta: "m² − n²", opciones: { a: "(m + n)(m − n)", b: "(m − n)²", c: "m² + n²" }, correcta: "a", explicacion: "Diferencia de cuadrados.\nResultado: (m + n)(m − n)" },
    { id: 5, pregunta: "x² − 10x + 25", opciones: { a: "(x − 5)²", b: "(x + 5)(x − 5)", c: "(x − 5)(x + 5)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz de x² = x, raíz de 25 = 5, signo −\nResultado: (x − 5)²" },
    { id: 6, pregunta: "3x² − 6x", opciones: { a: "3x(x − 2)", b: "3(x² − 6x)", c: "3x(x − 6)" }, correcta: "a", explicacion: "Factor común: 3x\n3x²/3x = x, −6x/3x = −2\nResultado: 3x(x − 2)" },
    { id: 7, pregunta: "4x² − 25", opciones: { a: "(2x + 5)(2x − 5)", b: "(4x + 5)(4x − 5)", c: "(2x − 5)²" }, correcta: "a", explicacion: "Raíz de 4x² = 2x, raíz de 25 = 5\nResultado: (2x + 5)(2x − 5)" },
    { id: 8, pregunta: "a² + 2a + 1", opciones: { a: "(a + 1)²", b: "(a + 1)(a − 1)", c: "a(a + 2) + 1" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz de a² = a, raíz de 1 = 1\nResultado: (a + 1)²" },
    { id: 9, pregunta: "x² − x − 12", opciones: { a: "(x − 4)(x + 3)", b: "(x + 4)(x − 3)", c: "(x − 6)(x + 2)" }, correcta: "a", explicacion: "Multiplicados −12, sumados −1.\nNúmeros: −4 y +3\nResultado: (x − 4)(x + 3)" },
    { id: 10, pregunta: "8y³ + 4y²", opciones: { a: "4y²(2y + 1)", b: "4y(2y² + y)", c: "8y²(y + 1)" }, correcta: "a", explicacion: "Factor común: 4y²\n8y³/4y² = 2y, 4y²/4y² = 1\nResultado: 4y²(2y + 1)" },
    { id: 11, pregunta: "x² − 1", opciones: { a: "(x + 1)(x − 1)", b: "(x − 1)²", c: "x(x − 1)" }, correcta: "a", explicacion: "Diferencia de cuadrados.\nRaíces: x y 1\nResultado: (x + 1)(x − 1)" },
    { id: 12, pregunta: "y² − 6y + 9", opciones: { a: "(y − 3)²", b: "(y + 3)(y − 3)", c: "(y − 9)(y − 1)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz de y² = y, raíz de 9 = 3, signo −\nResultado: (y − 3)²" },
    { id: 13, pregunta: "10ab − 15ac", opciones: { a: "5a(2b − 3c)", b: "5(2ab − 3ac)", c: "a(10b − 15c)" }, correcta: "a", explicacion: "MCD: 5 y a\n10ab/5a = 2b, −15ac/5a = −3c\nResultado: 5a(2b − 3c)" },
    { id: 14, pregunta: "x² + 7x + 10", opciones: { a: "(x + 5)(x + 2)", b: "(x + 10)(x + 1)", c: "(x − 5)(x − 2)" }, correcta: "a", explicacion: "Multiplicados 10, sumados 7.\n5 × 2 = 10, 5 + 2 = 7\nResultado: (x + 5)(x + 2)" },
    { id: 15, pregunta: "16 − x²", opciones: { a: "(4 + x)(4 − x)", b: "(x + 4)(x − 4)", c: "(4 − x)²" }, correcta: "a", explicacion: "Raíz de 16 = 4, raíz de x² = x\nResultado: (4 + x)(4 − x)" },
    { id: 16, pregunta: "m² + 8m + 16", opciones: { a: "(m + 4)²", b: "(m + 8)(m + 2)", c: "(m + 4)(m − 4)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz m y 4, signo +\nResultado: (m + 4)²" },
    { id: 17, pregunta: "2x² + 2x", opciones: { a: "2x(x + 1)", b: "2(x² + x)", c: "x(2x + 2)" }, correcta: "a", explicacion: "Factor común: 2x\n2x²/2x = x, 2x/2x = 1\nResultado: 2x(x + 1)" },
    { id: 18, pregunta: "x² − 2x − 15", opciones: { a: "(x − 5)(x + 3)", b: "(x + 5)(x − 3)", c: "(x − 15)(x + 1)" }, correcta: "a", explicacion: "Multiplicados −15, sumados −2.\nNúmeros: −5 y 3\nResultado: (x − 5)(x + 3)" },
    { id: 19, pregunta: "9x² − 1", opciones: { a: "(3x + 1)(3x − 1)", b: "(9x + 1)(9x − 1)", c: "(3x − 1)²" }, correcta: "a", explicacion: "Raíz de 9x² = 3x, raíz de 1 = 1\nResultado: (3x + 1)(3x − 1)" },
    { id: 20, pregunta: "a² − 14a + 49", opciones: { a: "(a − 7)²", b: "(a + 7)(a − 7)", c: "(a − 49)(a − 1)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz a y 7, signo −\nResultado: (a − 7)²" },
    { id: 21, pregunta: "6x²y − 3xy", opciones: { a: "3xy(2x − 1)", b: "3xy(2x)", c: "xy(6x − 3)" }, correcta: "a", explicacion: "Factor común: 3xy\n6x²y/3xy = 2x, −3xy/3xy = −1\nResultado: 3xy(2x − 1)" },
    { id: 22, pregunta: "x² + x − 20", opciones: { a: "(x + 5)(x − 4)", b: "(x − 5)(x + 4)", c: "(x + 10)(x − 2)" }, correcta: "a", explicacion: "Multiplicados −20, sumados +1.\nNúmeros: 5 y −4\nResultado: (x + 5)(x − 4)" },
    { id: 23, pregunta: "25x² − 36y²", opciones: { a: "(5x + 6y)(5x − 6y)", b: "(5x − 6y)²", c: "(25x + 36y)(25x − 36y)" }, correcta: "a", explicacion: "Raíz de 25x² = 5x, raíz de 36y² = 6y\nResultado: (5x + 6y)(5x − 6y)" },
    { id: 24, pregunta: "x² − 12x + 36", opciones: { a: "(x − 6)²", b: "(x + 6)(x − 6)", c: "(x − 9)(x − 4)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 6, signo −\nResultado: (x − 6)²" },
    { id: 25, pregunta: "4x² + 8x + 4", opciones: { a: "4(x + 1)²", b: "(2x + 2)²", c: "4(x² + 2x + 1)" }, correcta: "a", explicacion: "Paso 1: Factor común 4: 4(x² + 2x + 1)\nPaso 2: Trinomio: (x + 1)²\nResultado: 4(x + 1)²" },
    { id: 26, pregunta: "x² − 64", opciones: { a: "(x + 8)(x − 8)", b: "(x − 8)²", c: "(x + 32)(x − 32)" }, correcta: "a", explicacion: "Diferencia de cuadrados.\nRaíces: x y 8\nResultado: (x + 8)(x − 8)" },
    { id: 27, pregunta: "7m² − 7", opciones: { a: "7(m + 1)(m − 1)", b: "7(m² − 1)", c: "(7m + 7)(7m − 7)" }, correcta: "a", explicacion: "Paso 1: Factor común 7: 7(m² − 1)\nPaso 2: Diferencia de cuadrados: (m + 1)(m − 1)\nResultado: 7(m + 1)(m − 1)" },
    { id: 28, pregunta: "x² + 3x − 10", opciones: { a: "(x + 5)(x − 2)", b: "(x − 5)(x + 2)", c: "(x + 10)(x − 1)" }, correcta: "a", explicacion: "Multiplicados −10, sumados +3.\nNúmeros: 5 y −2\nResultado: (x + 5)(x − 2)" },
    { id: 29, pregunta: "100x² − 1", opciones: { a: "(10x + 1)(10x − 1)", b: "(10x − 1)²", c: "(50x + 1)(50x − 1)" }, correcta: "a", explicacion: "Raíz de 100x² = 10x, raíz de 1 = 1\nResultado: (10x + 1)(10x − 1)" },
    { id: 30, pregunta: "x² − 16x + 64", opciones: { a: "(x − 8)²", b: "(x + 8)(x − 8)", c: "(x − 8)(x + 8)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 8, signo −\nResultado: (x − 8)²" },
    { id: 31, pregunta: "2a²b + 4ab²", opciones: { a: "2ab(a + 2b)", b: "2ab(a + b)", c: "ab(2a + 4b)" }, correcta: "a", explicacion: "Factor común: 2ab\n2a²b/2ab = a, 4ab²/2ab = 2b\nResultado: 2ab(a + 2b)" },
    { id: 32, pregunta: "x² + 11x + 24", opciones: { a: "(x + 8)(x + 3)", b: "(x + 12)(x + 2)", c: "(x + 24)(x + 1)" }, correcta: "a", explicacion: "Multiplicados 24, sumados 11.\n8 × 3 = 24, 8 + 3 = 11\nResultado: (x + 8)(x + 3)" },
    { id: 33, pregunta: "1 − 49x²", opciones: { a: "(1 + 7x)(1 − 7x)", b: "(7x + 1)(7x − 1)", c: "(1 − 7x)²" }, correcta: "a", explicacion: "Raíz de 1 = 1, raíz de 49x² = 7x\nResultado: (1 + 7x)(1 − 7x)" },
    { id: 34, pregunta: "x² − 20x + 100", opciones: { a: "(x − 10)²", b: "(x + 10)(x − 10)", c: "(x − 50)(x − 2)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 10, signo −\nResultado: (x − 10)²" },
    { id: 35, pregunta: "5x³ − 5x", opciones: { a: "5x(x + 1)(x − 1)", b: "5x(x² − 1)", c: "5(x³ − x)" }, correcta: "a", explicacion: "Paso 1: Factor común 5x: 5x(x² − 1)\nPaso 2: Diferencia de cuadrados: (x + 1)(x − 1)\nResultado: 5x(x + 1)(x − 1)" },
    { id: 36, pregunta: "x² − 2x + 1", opciones: { a: "(x − 1)²", b: "(x + 1)(x − 1)", c: "x(x − 2) + 1" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 1, signo −\nResultado: (x − 1)²" },
    { id: 37, pregunta: "y² + 2y − 15", opciones: { a: "(y + 5)(y − 3)", b: "(y − 5)(y + 3)", c: "(y + 15)(y − 1)" }, correcta: "a", explicacion: "Multiplicados −15, sumados +2.\nNúmeros: 5 y −3\nResultado: (y + 5)(y − 3)" },
    { id: 38, pregunta: "81x² − 4", opciones: { a: "(9x + 2)(9x − 2)", b: "(9x − 2)²", c: "(81x + 4)(81x − 4)" }, correcta: "a", explicacion: "Raíz de 81x² = 9x, raíz de 4 = 2\nResultado: (9x + 2)(9x − 2)" },
    { id: 39, pregunta: "x² + 10x + 25", opciones: { a: "(x + 5)²", b: "(x + 5)(x − 5)", c: "(x + 25)(x + 1)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 5, signo +\nResultado: (x + 5)²" },
    { id: 40, pregunta: "12x² + 6x", opciones: { a: "6x(2x + 1)", b: "6(2x² + x)", c: "6x(2x)" }, correcta: "a", explicacion: "Factor común: 6x\n12x²/6x = 2x, 6x/6x = 1\nResultado: 6x(2x + 1)" },
    { id: 41, pregunta: "x² − 121", opciones: { a: "(x + 11)(x − 11)", b: "(x − 11)²", c: "(x + 11)²" }, correcta: "a", explicacion: "Diferencia de cuadrados.\nRaíces: x y 11\nResultado: (x + 11)(x − 11)" },
    { id: 42, pregunta: "x² − 9x + 20", opciones: { a: "(x − 5)(x − 4)", b: "(x + 5)(x + 4)", c: "(x − 10)(x − 2)" }, correcta: "a", explicacion: "Multiplicados 20, sumados −9.\nNúmeros: −5 y −4\nResultado: (x − 5)(x − 4)" },
    { id: 43, pregunta: "a²b² − 1", opciones: { a: "(ab + 1)(ab − 1)", b: "(ab − 1)²", c: "ab(ab − 1)" }, correcta: "a", explicacion: "Raíz de a²b² = ab, raíz de 1 = 1\nResultado: (ab + 1)(ab − 1)" },
    { id: 44, pregunta: "x² + 14x + 49", opciones: { a: "(x + 7)²", b: "(x + 7)(x − 7)", c: "(x + 49)(x + 1)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 7, signo +\nResultado: (x + 7)²" },
    { id: 45, pregunta: "4x³ − 16x²", opciones: { a: "4x²(x − 4)", b: "4x(x² − 4x)", c: "4x²(x + 4)" }, correcta: "a", explicacion: "Factor común: 4x²\n4x³/4x² = x, −16x²/4x² = −4\nResultado: 4x²(x − 4)" },
    { id: 46, pregunta: "x² − 36", opciones: { a: "(x + 6)(x − 6)", b: "(x − 6)²", c: "(x + 18)(x − 18)" }, correcta: "a", explicacion: "Diferencia de cuadrados.\nRaíces: x y 6\nResultado: (x + 6)(x − 6)" },
    { id: 47, pregunta: "x² + 2x − 8", opciones: { a: "(x + 4)(x − 2)", b: "(x − 4)(x + 2)", c: "(x + 8)(x − 1)" }, correcta: "a", explicacion: "Multiplicados −8, sumados +2.\nNúmeros: 4 y −2\nResultado: (x + 4)(x − 2)" },
    { id: 48, pregunta: "49 − x²", opciones: { a: "(7 + x)(7 − x)", b: "(x + 7)(x − 7)", c: "(7 − x)²" }, correcta: "a", explicacion: "Raíz de 49 = 7, raíz de x² = x\nResultado: (7 + x)(7 − x)" },
    { id: 49, pregunta: "x² − 18x + 81", opciones: { a: "(x − 9)²", b: "(x + 9)(x − 9)", c: "(x − 9)(x + 9)" }, correcta: "a", explicacion: "Trinomio cuadrado perfecto.\nRaíz x y 9, signo −\nResultado: (x − 9)²" },
    { id: 50, pregunta: "15x² + 5x", opciones: { a: "5x(3x + 1)", b: "5(3x² + x)", c: "5x(3x)" }, correcta: "a", explicacion: "Factor común: 5x\n15x²/5x = 3x, 5x/5x = 1\nResultado: 5x(3x + 1)" }
  ]
}

module.exports = { ejercicios }