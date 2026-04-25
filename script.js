let souls = 0;
let humanity = 0;
let orchiness = 0;
let startButton = document.getElementById("startButton");

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("game");

const storyText = document.getElementById("story");

const enemyContainer = document.getElementById("enemy-container");

let humanitySpan = document.getElementById("humanity");
let orchinessSpan = document.getElementById("orchiness");
let soulsSpan = document.getElementById("souls");

    function createChoiceButton(choice, id) {       // Función que crea botones de elección
        const btn = document.createElement("button");
        btn.textContent = choice.text;
        btn.id = id;

        btn.onclick = () => {
            if (choice.effects) applyEffects(choice.effects);
            if (choice.action) choice.action();

            const nextSceneId = typeof choice.next === "function" ? choice.next() : choice.next;    

            showScene(nextSceneId);
        };
        return btn
    }

function resetStats() {
    humanity = 0;
    orchiness = 0;
    souls = 0;
    updateStats();
}

function showScene(sceneId) {
    const scene = scenes[sceneId];
    if (!scene) {
        console.error("Escena no encontrada:", sceneId);
        return;
}
    // Si llegamos aquí, la escena existe
    gameScreen.style.backgroundImage = `url('${scene.background}')`;
    
    // Actualizar el texto de la historia
    storyText.textContent = scene.text;
    
    // Actualizar enemigos
    enemyContainer.innerHTML = "";
    if (scene.enemies && scene.enemies.length > 0) {
        scene.enemies.forEach(enemySrc => {
            const img = document.createElement("img");
            img.src = enemySrc;
            img.classList.add("enemy-image");
            enemyContainer.appendChild(img);
        });
    }

    const choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    if (scene.choices && scene.choices.length > 0){
        scene.choices.forEach((choice, index) =>{
            const btn = createChoiceButton(choice, `choice${index}`);
            choicesDiv.appendChild(btn);
        });
    }
};
    function applyEffects(effects){         // Función que aplica los efectos de las decisiones 
        if (effects.souls) souls += effects.souls;
        if (effects.humanity) humanity += effects.humanity;
        if (effects.orchiness) orchiness += effects.orchiness;

        updateStats();
    }

   


startButton.addEventListener("click", () => {
    startScreen.style.display = "none";
    gameScreen.style.display = "block";
    showScene("start");
});

function updateStats() {
    soulsSpan.textContent = souls;
    humanitySpan.textContent = humanity;
    orchinessSpan.textContent = orchiness; 
}

const scenes = {
    start: {
        text: 'El sol calienta tu espalda verde. No recuerdas tu nombre, pero te llega, como el eco de una memoria de la infancia, el recuerdo de manos pequeñas que no son tuyas. Tus manos grandes y toscas tiemblan, y las odias por temblar. El hambre que sientes es simple, pero algo plantado en tu pecho le añade miedo, fragilidad. Tres personas se acercan riéndose, comienzan a empuñar sus armas mientras te miran. Captas la palabra "Orkroir" entre sus risas. Tu espalda se eriza y tus colmillos se asoman, o quizá ya estaban asomados. Se están refiriendo a ti, estas personas no tienen buenas intenciones.',
        background: 'Assets/Despertar-Orco.png',
        enemies: [
            'Assets/Aventurero-Espada.png',
            'Assets/Aventurero-Arco.png',
            'Assets/Aventurera-Hechicera.png'
        ],
        choices: [
            { text: "Irte corriendo sin mirar atrás", next: "escapeInseguro", effects: {humanity: +10}},
            { text: "Atacarlos con todas tus fuerzas", next: "luchaDespertar", effects: {orchiness: +10}},
            { text: "Devolverles la sonrisa y saludarlos", next: "saludoHumano", effects: {humanity: +20}}
        ]
    },

    luchaDespertar: {
        text: "Te abalanzas con furia sobre ellos. La sorpresa inicial juega a tu favor, pero están bien organizados. Esta batalla es imposible de ganar...",
        background: 'Assets/Despertar-Orco.png',
        enemies: [
            'Assets/Aventurero-Espada.png',
            'Assets/Aventurero-Arco.png',
            'Assets/Aventurera-Hechicera.png'
        ],
        choices: [
            { text: "¡Atacarlos!", next: "capturaInicio" }
            
        ]

        },
    saludoHumano:{
        text: "Alzas la mano y saludas con una sonrisa al grupo, estos al principio se ponen aún más en guardia, pero luego se miran entre ellos, se ríen más todavía y se abalanzan para inmobilizarte.",
        background: "Assets/Despertar-Orco.png",
        enemies: [
            'Assets/Aventurero-Espada.png',
            'Assets/Aventurero-Arco.png',
            'Assets/Aventurera-Hechicera.png'
        ],
        choices:[
            { text: "¿Por qué?", next: "capturaInicio" }
        ]
    },
    capturaInicio: {
        text: "La hechicera pronuncia unas palabras con una entonación distinta a la anterior, de repente unas vides que parecen brotar de la misma tierra te atan las piernas, haciéndote tropezar y caer al suelo, el espadachín rápidamente se abalanza para inmobilizarte, pisándote la espalda, por último el arquero se acerca con cuerdas y comienza a atarte las manos detrás de ti, te sientes humillado",
        background: "Assets/Captura-Inicio.png",
        choices:[
            {text: "Resistirte", effects: {orchiness: +5}, next: () => {if (orchiness >= 10) return "escapeBruto"; 
                                                                       else return "finDemo"},},
            {text: "Rendirte", effects: {humanity: +5}, next: "finDemo"},
            {text: "Llorar y rogarles que te liberen", effects: {humanity: +10}, next: "finDemo"}

        ]
     },
    escapeBruto: {
        text: "Eres más poderoso de lo que pensabas, una bestia... Ruges con furia y logras romper las vides en tus piernas, te agitas y desestabilizas al espadachín que te pisaba, el astuto arquero da varios pasos hacia atrás y prepara una flecha, la hechicera ya está recitando, pero tus gruesas piernas ya te han puesto en pie y encaminado en una dirección incierta, pero que sientes correcta.",
        background: "Assets/Despertar-Orco.png",
        choices:[
            {text: "Seguir corriendo", next: "escapeInseguro"}],
    },
    escapeInseguro: {
        text: "Corres tan rápido como tus piernas te lo permiten, adentrándote en el bosque cercano. Escuchas sus voces reducirse en volumen a más te alejas, hasta que sin darte cuenta, ni siquiera los escuchas, sin embargo ahora estás tan perdido como antes, adentrado en un frondoso bosque que parece tragarse la luz del día, escuchas el crujir de unas ramas de un arbusto cercano, lo que te debería poner en alerta otra vez, parece que no puedes descansar todavía.",
        background: 'Assets/Zona-de-Cría.png',
        choices:[
            {text: "Investigar el ruido", effects: {humanity: +5}, next: "emboscada"},
            {text: "Ignorar el ruido y seguir caminando bosque adentro", effects: {orchiness: +5}, next: "emboscada"},
            {text: "Ignorar el ruido y abandonar el bosque", next: "finDemo"}
        ]
        },
    

    
    
        emboscada: {
        text: "De repente, de entre los arbustos, aparece un arquero con una flecha apuntando directamente a tu pecho, parece que está solo, quizá ahora tienes una oportunidad en la que no necesites huir",
        background: 'Assets/Zona-de-Cría.png',
        enemies: [
            'Assets/Cazador-Duda.png',
           ],
        choices:[
            {text: "Atacarlo con tus manos antes de que dispare", effects: {orchiness: +10}, next: "finDemo"},
            {text: "Alzar tus manos para dialogar con él", effects: {humanity: +10}, next: "finDemo"},

        ]
    },    
    finDemo:{
        text: "¡Gracias por jugar la demo! Espero que te haya gustado y que estés emocionado por lo que viene. Esta es solo una pequeña muestra de la historia y las decisiones que podrás tomar en el juego completo.",
        background: 'Assets/Zona-de-Cría.png',
        choices:[
            {text: "Reiniciar demo", next: "start", action: resetStats}
        ]
    }
}
