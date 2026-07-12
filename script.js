import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const anatomyData = {
  cabeza: {
    label: "Cabeza y cuello",
    view: { centerY: 0.86, distance: 0.72 },
    muscles: [
      {
        name: "Masetero",
        focus: { position: [0.42, 1.78, 1.35], target: [0.18, 1.72, 0] },
        description: "Músculo fuerte situado a cada lado de la mandíbula. Es uno de los principales músculos de la masticación.",
        location: "Cara lateral de la mandíbula.",
        function: "Elevar la mandíbula y cerrar la boca.",
        movement: "Masticación y cierre mandibular.",
        fact: "El masetero puede generar una gran fuerza en relación con su tamaño."
      },
      {
        name: "Temporal",
        focus: { position: [0.5, 1.92, 1.42], target: [0.16, 1.85, 0] },
        description: "Músculo ancho con forma de abanico que ocupa gran parte de la región lateral del cráneo.",
        location: "Fosa temporal, a los lados del cráneo.",
        function: "Elevar y retraer la mandíbula.",
        movement: "Cierre de la boca y desplazamiento posterior de la mandíbula.",
        fact: "Sus fibras anteriores y posteriores pueden participar en movimientos diferentes."
      },
      {
        name: "Esternocleidomastoideo",
        focus: { position: [0.42, 1.62, 1.55], target: [0.12, 1.58, 0] },
        description: "Músculo superficial y alargado del cuello que conecta el esternón y la clavícula con el cráneo.",
        location: "Parte anterior y lateral del cuello.",
        function: "Flexionar, inclinar y rotar la cabeza.",
        movement: "Rotación de la cabeza hacia el lado contrario.",
        fact: "Cuando ambos lados se contraen juntos, ayudan a flexionar el cuello."
      },
      {
        name: "Trapecio superior",
        focus: { position: [0.72, 1.55, 1.8], target: [0, 1.48, 0] },
        description: "Porción superior del trapecio que participa en el movimiento del cuello y la cintura escapular.",
        location: "Parte posterior del cuello y hombros.",
        function: "Elevar la escápula y extender el cuello.",
        movement: "Elevación de hombros y extensión cervical.",
        fact: "Suele acumular tensión durante posturas prolongadas."
      }
    ]
  },

  tronco: {
    label: "Tronco",
    view: { centerY: 0.58, distance: 1.02 },
    muscles: [
      {
        name: "Pectoral mayor",
        focus: { position: [0.7, 1.28, 1.75], target: [0.15, 1.25, 0] },
        description: "Músculo grande y superficial que cubre la parte anterior del tórax.",
        location: "Pecho, desde la clavícula y el esternón hasta el húmero.",
        function: "Aducir y rotar internamente el brazo.",
        movement: "Empujar, abrazar y llevar el brazo hacia el centro del cuerpo.",
        fact: "Está formado por una porción clavicular y otra esternocostal."
      },
      {
        name: "Recto abdominal",
        focus: { position: [0.45, 1.0, 1.65], target: [0, 0.98, 0] },
        description: "Músculo vertical de la pared anterior del abdomen, conocido popularmente como abdominales.",
        location: "Desde el pubis hasta el esternón y los cartílagos costales.",
        function: "Flexionar el tronco y estabilizar la pelvis.",
        movement: "Flexión abdominal y control postural.",
        fact: "Las intersecciones tendinosas forman el aspecto segmentado del abdomen."
      },
      {
        name: "Oblicuo externo",
        focus: { position: [0.85, 1.02, 1.75], target: [0.28, 1.0, 0] },
        description: "Músculo ancho de la pared lateral del abdomen con fibras orientadas diagonalmente.",
        location: "Laterales del abdomen.",
        function: "Rotar y flexionar lateralmente el tronco.",
        movement: "Giros del torso y compresión abdominal.",
        fact: "Trabaja con el oblicuo interno del lado contrario durante la rotación."
      },
      {
        name: "Dorsal ancho",
        focus: { position: [-0.85, 1.22, -1.75], target: [0, 1.18, 0] },
        description: "Músculo amplio y plano que cubre gran parte de la espalda inferior y media.",
        location: "Zona posterior del tronco, desde la columna hasta el húmero.",
        function: "Extender, aducir y rotar internamente el brazo.",
        movement: "Jalar, trepar y llevar el brazo hacia atrás.",
        fact: "Es uno de los músculos más grandes de la espalda."
      },
      {
        name: "Erectores espinales",
        focus: { position: [0.55, 1.15, -1.65], target: [0, 1.1, 0] },
        description: "Grupo de músculos largos que recorren ambos lados de la columna vertebral.",
        location: "Región posterior del tronco, paralelos a la columna.",
        function: "Extender y estabilizar la columna.",
        movement: "Mantener la postura erguida e inclinar el tronco.",
        fact: "Actúan continuamente para sostener la postura."
      }
    ]
  },

  extremidades: {
    label: "Extremidades",
    view: { centerY: 0.36, distance: 1.08 },
    muscles: [
      {
        name: "Deltoides",
        focus: { position: [0.95, 1.48, 1.85], target: [0.38, 1.42, 0] },
        description: "Músculo redondeado que cubre el hombro y da forma a su contorno.",
        location: "Alrededor de la articulación del hombro.",
        function: "Abducir el brazo.",
        movement: "Elevar el brazo lateralmente.",
        fact: "Sus fibras anteriores, medias y posteriores tienen acciones distintas."
      },
      {
        name: "Bíceps braquial",
        focus: { position: [1.05, 1.22, 1.7], target: [0.48, 1.18, 0] },
        description: "Músculo de dos cabezas situado en la parte anterior del brazo.",
        location: "Desde la escápula hasta el radio.",
        function: "Flexionar el codo y supinar el antebrazo.",
        movement: "Doblar el brazo y girar la palma hacia arriba.",
        fact: "Aunque es muy visible, no es el único músculo flexor del codo."
      },
      {
        name: "Tríceps braquial",
        focus: { position: [1.0, 1.25, -1.7], target: [0.46, 1.2, 0] },
        description: "Músculo grande de tres cabezas situado en la parte posterior del brazo.",
        location: "Parte posterior del brazo, hasta el cúbito.",
        function: "Extender el codo.",
        movement: "Estirar el brazo.",
        fact: "Ocupa una parte importante del volumen total del brazo."
      },
      {
        name: "Cuádriceps femoral",
        focus: { position: [0.72, 0.66, 1.72], target: [0.22, 0.68, 0] },
        description: "Grupo de cuatro músculos que ocupa la parte anterior del muslo.",
        location: "Desde la pelvis y el fémur hasta la tibia.",
        function: "Extender la rodilla.",
        movement: "Caminar, correr, saltar y levantarse.",
        fact: "El recto femoral también participa en la flexión de la cadera."
      },
      {
        name: "Isquiotibiales",
        focus: { position: [0.72, 0.66, -1.72], target: [0.22, 0.68, 0] },
        description: "Grupo muscular formado principalmente por bíceps femoral, semitendinoso y semimembranoso.",
        location: "Parte posterior del muslo.",
        function: "Flexionar la rodilla y extender la cadera.",
        movement: "Correr, saltar y llevar la pierna hacia atrás.",
        fact: "Son especialmente importantes durante la fase de aceleración al correr."
      },
      {
        name: "Gastrocnemio",
        focus: { position: [0.62, 0.28, -1.55], target: [0.2, 0.3, 0] },
        description: "Músculo superficial de la pantorrilla, también conocido como gemelo.",
        location: "Parte posterior de la pierna.",
        function: "Realizar la flexión plantar del tobillo.",
        movement: "Ponerse de puntillas, caminar y saltar.",
        fact: "Cruza tanto la articulación de la rodilla como la del tobillo."
      }
    ]
  }
};

const categoryButtons = document.querySelectorAll(".category-button");
const muscleButtonsContainer = document.querySelector("#muscleButtons");
const muscleCount = document.querySelector("#muscleCount");
const regionTag = document.querySelector("#regionTag");
const muscleName = document.querySelector("#muscleName");
const muscleDescription = document.querySelector("#muscleDescription");
const muscleLocation = document.querySelector("#muscleLocation");
const muscleFunction = document.querySelector("#muscleFunction");
const muscleMovement = document.querySelector("#muscleMovement");
const muscleFact = document.querySelector("#muscleFact");
const muscleInitial = document.querySelector("#muscleInitial");

const viewer = document.querySelector(".viewer-card");
const canvas = document.querySelector("#threeCanvas");
const loaderElement = document.querySelector("#loader");
const resetButton = document.querySelector("#resetCamera");
const autoRotateCheckbox = document.querySelector("#autoRotate");

let currentCategory = "cabeza";
let currentMuscleIndex = 0;

let cameraAnimation = null;

function animateCameraTo(position, target, duration = 650) {
  const scale = modelSize || 1;

  cameraAnimation = {
    startTime: performance.now(),
    duration,
    fromPosition: camera.position.clone(),
    toPosition: new THREE.Vector3(
      position[0] * scale,
      position[1] * scale,
      position[2] * scale
    ),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(
      target[0] * scale,
      target[1] * scale,
      target[2] * scale
    )
  };
}

function animateCameraToWorld(position, target, duration = 650) {
  cameraAnimation = {
    startTime: performance.now(),
    duration,
    fromPosition: camera.position.clone(),
    toPosition: position.clone(),
    fromTarget: controls.target.clone(),
    toTarget: target.clone()
  };
}

function focusMuscle(categoryKey, muscleIndex) {
  const muscle = anatomyData[categoryKey].muscles[muscleIndex];

  if (!muscle.focus) return;

  // Convertir las coordenadas antiguas en una vista centrada y más cercana.
  const targetY = Math.min(
    modelHeight * 0.94,
    Math.max(modelHeight * 0.1, muscle.focus.target[1] * modelHeight / 2)
  );

  const targetX = muscle.focus.target[0] * modelWidth * 0.55;
  const side = muscle.focus.position[2] < 0 ? -1 : 1;
  const distance = Math.max(modelHeight, modelWidth) * 0.68;

  animateCameraToWorld(
    new THREE.Vector3(
      targetX + muscle.focus.position[0] * modelWidth * 0.16,
      targetY + modelHeight * 0.02,
      distance * side
    ),
    new THREE.Vector3(targetX, targetY, 0),
    720
  );
}

function updateInformation(categoryKey, muscleIndex) {
  const category = anatomyData[categoryKey];
  const muscle = category.muscles[muscleIndex];

  regionTag.textContent = category.label;
  muscleName.textContent = muscle.name;
  muscleDescription.textContent = muscle.description;
  muscleLocation.textContent = muscle.location;
  muscleFunction.textContent = muscle.function;
  muscleMovement.textContent = muscle.movement;
  muscleFact.textContent = muscle.fact;
  muscleInitial.textContent = muscle.name.charAt(0);

  document.querySelectorAll(".muscle-button").forEach((button, index) => {
    button.classList.toggle("active", index === muscleIndex);
  });
}

function renderMuscles(categoryKey) {
  const category = anatomyData[categoryKey];
  muscleButtonsContainer.innerHTML = "";
  muscleCount.textContent = category.muscles.length;

  category.muscles.forEach((muscle, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "muscle-button";
    button.textContent = muscle.name;

    button.addEventListener("click", () => {
      currentMuscleIndex = index;
      updateInformation(categoryKey, index);
      focusMuscle(categoryKey, index);
    });

    muscleButtonsContainer.appendChild(button);
  });

  currentMuscleIndex = 0;
  updateInformation(categoryKey, 0);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    categoryButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    renderMuscles(currentCategory);
    focusCategory(currentCategory);
  });
});

renderMuscles(currentCategory);


const theoryData = [
  {
    title: "La célula",
    icon: "C",
    description: "La célula es la unidad básica estructural y funcional de los seres vivos. En ella ocurren procesos esenciales como la obtención de energía, la síntesis de proteínas y la reproducción celular. Las células pueden ser procariotas o eucariotas.",
    key: "Toda forma de vida está constituida por una o más células."
  },
  {
    title: "Lípidos",
    icon: "L",
    description: "Los lípidos son biomoléculas formadas principalmente por carbono, hidrógeno y oxígeno. Cumplen funciones de reserva energética, protección y formación de las membranas celulares. Entre ellos se encuentran las grasas, los aceites, los fosfolípidos y el colesterol.",
    key: "Además de almacenar energía, los fosfolípidos son componentes fundamentales de la membrana celular."
  },
  {
    title: "Carbohidratos",
    icon: "CH",
    description: "Los carbohidratos constituyen una de las principales fuentes de energía del organismo. Están formados principalmente por carbono, hidrógeno y oxígeno. La glucosa es especialmente importante porque las células pueden utilizarla para producir energía.",
    key: "La glucosa puede degradarse mediante rutas metabólicas para contribuir a la producción de ATP."
  },
  {
    title: "Molécula y biomolécula",
    icon: "M",
    description: "Una molécula está formada por dos o más átomos unidos mediante enlaces químicos. Una biomolécula es una molécula presente en los seres vivos o relacionada con sus procesos biológicos, como los carbohidratos, lípidos, proteínas y ácidos nucleicos.",
    key: "No toda molécula es una biomolécula, pero todas las biomoléculas están constituidas por átomos enlazados."
  },
  {
    title: "Aminoácidos",
    icon: "AA",
    description: "Los aminoácidos son las unidades básicas que forman las proteínas. El organismo utiliza 20 aminoácidos principales para construir proteínas relacionadas con músculos, enzimas, transporte, señalización y muchas otras funciones.",
    key: "Los aminoácidos se unen mediante enlaces peptídicos para formar cadenas que dan origen a las proteínas."
  },
  {
    title: "Ciclo de Krebs",
    icon: "K",
    description: "El ciclo de Krebs es una serie de reacciones metabólicas que, en células eucariotas, ocurre principalmente en la matriz mitocondrial. Participa en la oxidación del acetil-CoA y genera moléculas como NADH y FADH₂, que contribuyen posteriormente a la producción de ATP.",
    key: "Es una ruta central del metabolismo porque conecta el aprovechamiento energético de carbohidratos, grasas y algunos aminoácidos."
  },
  {
    title: "Distribución electrónica",
    icon: "e⁻",
    description: "La distribución electrónica describe cómo se organizan los electrones de un átomo en niveles y subniveles de energía. Esta organización influye en sus propiedades químicas y en la manera en que puede formar enlaces con otros átomos.",
    key: "Ejemplo: el carbono tiene 6 electrones y su configuración electrónica es 1s² 2s² 2p². Su capacidad para formar cuatro enlaces es esencial para la diversidad de las biomoléculas."
  }
];

const theoryButtons = document.querySelector("#theoryButtons");
const theoryTitle = document.querySelector("#theoryTitle");
const theoryDescription = document.querySelector("#theoryDescription");
const theoryKey = document.querySelector("#theoryKey");
const theoryIcon = document.querySelector("#theoryIcon");


const interactiveModule = document.querySelector("#interactiveModule");
const krebsModule = document.querySelector("#krebsModule");
const electronModule = document.querySelector("#electronModule");

const krebsSteps = [
  {
    molecule: "Citrato",
    title: "Formación de citrato",
    description: "El acetil-CoA se combina con oxaloacetato para formar citrato, una molécula de seis carbonos.",
    energy: "No produce energía directamente."
  },
  {
    molecule: "Isocitrato",
    title: "Reorganización del citrato",
    description: "El citrato cambia su estructura y se convierte en isocitrato mediante una reacción de isomerización.",
    energy: "No produce energía directamente."
  },
  {
    molecule: "α-cetoglutarato",
    title: "Primera descarboxilación",
    description: "El isocitrato pierde un carbono en forma de CO₂ y se oxida para producir α-cetoglutarato.",
    energy: "Produce 1 NADH."
  },
  {
    molecule: "Succinil-CoA",
    title: "Segunda descarboxilación",
    description: "El α-cetoglutarato pierde otro CO₂ y se transforma en succinil-CoA.",
    energy: "Produce 1 NADH."
  },
  {
    molecule: "Succinato",
    title: "Formación de succinato",
    description: "El succinil-CoA se convierte en succinato y la energía liberada permite formar una molécula energética.",
    energy: "Produce 1 GTP o ATP."
  },
  {
    molecule: "Fumarato",
    title: "Oxidación del succinato",
    description: "El succinato se oxida y forma fumarato.",
    energy: "Produce 1 FADH₂."
  },
  {
    molecule: "Malato",
    title: "Hidratación del fumarato",
    description: "El fumarato incorpora agua y se transforma en malato.",
    energy: "No produce energía directamente."
  },
  {
    molecule: "Oxaloacetato",
    title: "Regeneración del oxaloacetato",
    description: "El malato se oxida para regenerar oxaloacetato, permitiendo que el ciclo comience nuevamente.",
    energy: "Produce 1 NADH."
  }
];

const krebsCycle = document.querySelector("#krebsCycle");
const krebsStepCounter = document.querySelector("#krebsStepCounter");
const krebsMolecule = document.querySelector("#krebsMolecule");
const krebsStepTitle = document.querySelector("#krebsStepTitle");
const krebsStepDescription = document.querySelector("#krebsStepDescription");
const krebsEnergy = document.querySelector("#krebsEnergy");
const krebsPrev = document.querySelector("#krebsPrev");
const krebsNext = document.querySelector("#krebsNext");
const krebsPlay = document.querySelector("#krebsPlay");

let currentKrebsStep = 0;
let krebsTimer = null;

function renderKrebsNodes() {
  krebsCycle.innerHTML = "";

  krebsSteps.forEach((step, index) => {
    const angle = (index / krebsSteps.length) * Math.PI * 2 - Math.PI / 2;
    const radius = 42;
    const x = 50 + Math.cos(angle) * radius;
    const y = 50 + Math.sin(angle) * radius;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "krebs-node";
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    button.textContent = step.molecule;
    button.addEventListener("click", () => {
      stopKrebsPlayback();
      showKrebsStep(index);
    });

    krebsCycle.appendChild(button);
  });
}

function showKrebsStep(index) {
  currentKrebsStep = (index + krebsSteps.length) % krebsSteps.length;
  const step = krebsSteps[currentKrebsStep];

  krebsStepCounter.textContent = `${currentKrebsStep + 1} / ${krebsSteps.length}`;
  krebsMolecule.textContent = step.molecule;
  krebsStepTitle.textContent = step.title;
  krebsStepDescription.textContent = step.description;
  krebsEnergy.textContent = step.energy;

  document.querySelectorAll(".krebs-node").forEach((node, nodeIndex) => {
    node.classList.toggle("active", nodeIndex === currentKrebsStep);
  });
}

function stopKrebsPlayback() {
  if (krebsTimer) {
    clearInterval(krebsTimer);
    krebsTimer = null;
    krebsPlay.textContent = "Reproducir ciclo";
  }
}

krebsPrev.addEventListener("click", () => {
  stopKrebsPlayback();
  showKrebsStep(currentKrebsStep - 1);
});

krebsNext.addEventListener("click", () => {
  stopKrebsPlayback();
  showKrebsStep(currentKrebsStep + 1);
});

krebsPlay.addEventListener("click", () => {
  if (krebsTimer) {
    stopKrebsPlayback();
    return;
  }

  krebsPlay.textContent = "Pausar";
  krebsTimer = setInterval(() => {
    showKrebsStep(currentKrebsStep + 1);
  }, 1800);
});

renderKrebsNodes();
showKrebsStep(0);

const elementsData = [
  { name: "Hidrógeno", symbol: "H", atomicNumber: 1, configuration: "1s¹", shells: [1], valence: 1 },
  { name: "Carbono", symbol: "C", atomicNumber: 6, configuration: "1s² 2s² 2p²", shells: [2, 4], valence: 4 },
  { name: "Nitrógeno", symbol: "N", atomicNumber: 7, configuration: "1s² 2s² 2p³", shells: [2, 5], valence: 5 },
  { name: "Oxígeno", symbol: "O", atomicNumber: 8, configuration: "1s² 2s² 2p⁴", shells: [2, 6], valence: 6 },
  { name: "Sodio", symbol: "Na", atomicNumber: 11, configuration: "1s² 2s² 2p⁶ 3s¹", shells: [2, 8, 1], valence: 1 },
  { name: "Cloro", symbol: "Cl", atomicNumber: 17, configuration: "1s² 2s² 2p⁶ 3s² 3p⁵", shells: [2, 8, 7], valence: 7 }
];

const elementSelector = document.querySelector("#elementSelector");
const atomModel = document.querySelector("#atomModel");
const elementSymbol = document.querySelector("#elementSymbol");
const elementName = document.querySelector("#elementName");
const atomicNumber = document.querySelector("#atomicNumber");
const electronConfiguration = document.querySelector("#electronConfiguration");
const shellDistribution = document.querySelector("#shellDistribution");
const valenceElectrons = document.querySelector("#valenceElectrons");

function renderAtom(element) {
  atomModel.innerHTML = "";

  const nucleus = document.createElement("div");
  nucleus.className = "nucleus";
  nucleus.textContent = element.symbol;
  atomModel.appendChild(nucleus);

  element.shells.forEach((electronCount, shellIndex) => {
    const size = 130 + shellIndex * 80;
    const shell = document.createElement("div");
    shell.className = "electron-shell";
    shell.style.width = `${size}px`;
    shell.style.height = `${size}px`;
    atomModel.appendChild(shell);

    for (let electronIndex = 0; electronIndex < electronCount; electronIndex++) {
      const angle = (electronIndex / electronCount) * Math.PI * 2 - Math.PI / 2;
      const radius = size / 2;
      const x = 165 + Math.cos(angle) * radius;
      const y = 165 + Math.sin(angle) * radius;

      const electron = document.createElement("span");
      electron.className = "electron-dot";
      electron.style.left = `${x}px`;
      electron.style.top = `${y}px`;
      atomModel.appendChild(electron);
    }
  });
}

function showElement(index) {
  const element = elementsData[index];

  elementSymbol.textContent = element.symbol;
  elementName.textContent = element.name;
  atomicNumber.textContent = `Número atómico: ${element.atomicNumber}`;
  electronConfiguration.textContent = element.configuration;
  valenceElectrons.textContent = element.valence;

  shellDistribution.innerHTML = "";
  element.shells.forEach((count, shellIndex) => {
    const chip = document.createElement("span");
    chip.className = "shell-chip";
    chip.textContent = `Capa ${shellIndex + 1}: ${count} e⁻`;
    shellDistribution.appendChild(chip);
  });

  document.querySelectorAll(".element-button").forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
  });

  renderAtom(element);
}

elementsData.forEach((element, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "element-button";
  button.textContent = `${element.symbol} · ${element.name}`;
  button.addEventListener("click", () => showElement(index));
  elementSelector.appendChild(button);
});

showElement(1);

function updateInteractiveTheory(title) {
  interactiveModule.classList.add("hidden");
  krebsModule.classList.add("hidden");
  electronModule.classList.add("hidden");
  stopKrebsPlayback();

  if (title === "Ciclo de Krebs") {
    interactiveModule.classList.remove("hidden");
    krebsModule.classList.remove("hidden");
  }

  if (title === "Distribución electrónica") {
    interactiveModule.classList.remove("hidden");
    electronModule.classList.remove("hidden");
  }
}

function showTheory(index) {
  const item = theoryData[index];
  theoryTitle.textContent = item.title;
  theoryDescription.textContent = item.description;
  theoryKey.textContent = item.key;
  theoryIcon.textContent = item.icon;
  updateInteractiveTheory(item.title);

  document.querySelectorAll(".theory-button").forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
  });
}

theoryData.forEach((item, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theory-button";
  button.textContent = item.title;
  button.addEventListener("click", () => showTheory(index));
  theoryButtons.appendChild(button);
});

showTheory(0);


// Escena 3D
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  38,
  viewer.clientWidth / viewer.clientHeight,
  0.01,
  1000
);

camera.position.set(0, 1.2, 4);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(viewer.clientWidth, viewer.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.autoRotate = false;
controls.autoRotateSpeed = 1;
controls.target.set(0, 1, 0);

scene.add(new THREE.HemisphereLight(0xdde7ff, 0x17111f, 2.15));

const keyLight = new THREE.DirectionalLight(0xffffff, 4);
keyLight.position.set(4, 6, 5);
keyLight.castShadow = true;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x8a75ff, 3);
fillLight.position.set(-4, 3, 2);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0x50c8ff, 2.4);
rimLight.position.set(1, 4, -5);
scene.add(rimLight);

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(2.8, 96),
  new THREE.MeshStandardMaterial({
    color: 0x171a24,
    roughness: 0.82,
    metalness: 0.12,
    transparent: true,
    opacity: 0.72
  })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.015;
floor.receiveShadow = true;
scene.add(floor);

let modelSize = 1;
let modelHeight = 1;
let modelWidth = 1;
let modelDepth = 1;
let initialCameraPosition = camera.position.clone();
let initialTarget = controls.target.clone();

function focusCategory(categoryKey) {
  const category = anatomyData[categoryKey];
  const centerY = modelHeight * category.view.centerY;

  // Distancia basada en el tamaño real del modelo.
  // Un valor menor produce más zoom.
  const distance = Math.max(modelHeight, modelWidth) * category.view.distance;

  animateCameraToWorld(
    new THREE.Vector3(0, centerY, distance),
    new THREE.Vector3(0, centerY, 0),
    760
  );
}

new GLTFLoader().load(
  "./humano.glb",
  (gltf) => {
    const model = gltf.scene;

    model.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;

        if (Array.isArray(object.material)) {
          object.material = object.material.map((material) => material.clone());
        } else if (object.material) {
          object.material = object.material.clone();
        }
      }
    });

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    model.position.sub(center);
    model.position.y += size.y / 2;
    scene.add(model);

    const maxDimension = Math.max(size.x, size.y, size.z);
    modelSize = maxDimension;
    modelHeight = size.y;
    modelWidth = size.x;
    modelDepth = size.z;

    const cameraDistance =
      maxDimension /
      (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));

    camera.near = Math.max(maxDimension / 100, 0.01);
    camera.far = Math.max(maxDimension * 100, 100);
    camera.updateProjectionMatrix();

    camera.position.set(
      maxDimension * 0.18,
      size.y * 0.52,
      cameraDistance * 1.35
    );

    controls.target.set(0, size.y * 0.48, 0);
    controls.minDistance = maxDimension * 0.5;
    controls.maxDistance = maxDimension * 5;
    controls.update();

    initialCameraPosition = camera.position.clone();
    initialTarget = controls.target.clone();

    floor.scale.setScalar(Math.max(1, maxDimension / 2.5));
    loaderElement.classList.add("hidden");

    // Centrar la categoría activa al terminar de cargar.
    setTimeout(() => focusCategory(currentCategory), 120);
  },
  (progressEvent) => {
    if (!progressEvent.total) return;

    const progress = Math.round(
      (progressEvent.loaded / progressEvent.total) * 100
    );

    loaderElement.querySelector("p").textContent =
      `Cargando modelo 3D... ${progress}%`;
  },
  (error) => {
    console.error("No se pudo cargar el modelo GLB:", error);
    loaderElement.querySelector("p").textContent =
      "No se pudo cargar el modelo. Abre el proyecto usando Live Server.";
  }
);

resetButton.addEventListener("click", () => {
  cameraAnimation = {
    startTime: performance.now(),
    duration: 700,
    fromPosition: camera.position.clone(),
    toPosition: initialCameraPosition.clone(),
    fromTarget: controls.target.clone(),
    toTarget: initialTarget.clone()
  };
});

autoRotateCheckbox.addEventListener("change", (event) => {
  controls.autoRotate = event.target.checked;
});

function resizeRenderer() {
  const width = viewer.clientWidth;
  const height = viewer.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

new ResizeObserver(resizeRenderer).observe(viewer);

function animate() {
  requestAnimationFrame(animate);

  if (cameraAnimation) {
    const elapsed = performance.now() - cameraAnimation.startTime;
    const progress = Math.min(elapsed / cameraAnimation.duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    camera.position.lerpVectors(
      cameraAnimation.fromPosition,
      cameraAnimation.toPosition,
      eased
    );

    controls.target.lerpVectors(
      cameraAnimation.fromTarget,
      cameraAnimation.toTarget,
      eased
    );

    if (progress >= 1) {
      cameraAnimation = null;
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

animate();
