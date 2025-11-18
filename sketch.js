// Zmienne globalne
let video;
let detections = [];
let modelsLoaded = false;

// Model options dla face-api.js
const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/model/';

async function setup() {
    // Tworzenie canvas
    let canvas = createCanvas(640, 480);
    canvas.parent('canvas-container');

    // Inicjalizacja kamery
    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    // Ładowanie modeli AI
    await loadModels();

    // Ukryj komunikat ładowania
    let loadingDiv = document.getElementById('loading');
    if (loadingDiv) loadingDiv.style.display = 'none';

    // Rozpocznij detekcję
    detectFaces();
}

async function loadModels() {
    updateStatus('Ładowanie modeli wykrywania twarzy...');

    try {
        // Ładowanie różnych modeli face-api.js
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        updateStatus('✓ Detektor twarzy załadowany');

        await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
        updateStatus('✓ Model punktów charakterystycznych załadowany');

        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
        updateStatus('✓ Model rozpoznawania emocji załadowany');

        modelsLoaded = true;
        updateStatus('✅ Wszystkie modele załadowane! Detekcja aktywna.');
    } catch (error) {
        updateStatus('❌ Błąd ładowania modeli: ' + error.message);
        console.error('Error loading models:', error);
    }
}

async function detectFaces() {
    if (!modelsLoaded) {
        setTimeout(detectFaces, 100);
        return;
    }

    // Konwersja elementu video p5.js na element HTML
    const videoElement = video.elt;

    // Wykrywanie twarzy z dodatkowymi danymi
    detections = await faceapi
        .detectAllFaces(videoElement, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceExpressions();

    // Kontynuuj detekcję
    setTimeout(detectFaces, 100);
}

function draw() {
    // Rysowanie obrazu z kamery
    push();
    translate(width, 0);
    scale(-1, 1); // Odbicie lustrzane
    image(video, 0, 0, width, height);
    pop();

    // Jeśli są wykryte twarze, rysuj punkty charakterystyczne
    if (detections && detections.length > 0) {
        drawFacialFeatures();
        displayDetectionInfo();
    }
}

function drawFacialFeatures() {
    for (let detection of detections) {
        const landmarks = detection.landmarks;

        // OCZY
        drawEyes(landmarks);

        // NOS
        drawNose(landmarks);

        // USTA
        drawMouth(landmarks);

        // SZCZĘKA (kontur twarzy)
        drawJawline(landmarks);

        // BRWI
        drawEyebrows(landmarks);

        // Ramka wokół twarzy
        drawFaceBox(detection);

        // Informacje o emocjach
        drawExpressions(detection);
    }
}

function drawEyes(landmarks) {
    // Lewe oko
    const leftEye = landmarks.getLeftEye();
    drawLandmarkGroup(leftEye, color(0, 255, 255), 'LEWE OKO');

    // Prawe oko
    const rightEye = landmarks.getRightEye();
    drawLandmarkGroup(rightEye, color(0, 255, 255), 'PRAWE OKO');

    // Sprawdzanie czy oczy są otwarte (prosta heurystyka)
    const leftEyeHeight = calculateEyeHeight(leftEye);
    const rightEyeHeight = calculateEyeHeight(rightEye);

    // Wyświetlanie statusu oczu
    push();
    fill(255);
    stroke(0);
    strokeWeight(2);
    textSize(12);
    const leftCenter = getCenterPoint(leftEye);
    text(leftEyeHeight > 0.015 ? '👁️ OTWARTE' : '😑 ZAMKNIĘTE',
        width - leftCenter.x - 60, leftCenter.y - 20);

    const rightCenter = getCenterPoint(rightEye);
    text(rightEyeHeight > 0.015 ? '👁️ OTWARTE' : '😑 ZAMKNIĘTE',
        width - rightCenter.x - 60, rightCenter.y - 20);
    pop();
}

function drawNose(landmarks) {
    const nose = landmarks.getNose();
    drawLandmarkGroup(nose, color(255, 255, 0), 'NOS');
}

function drawMouth(landmarks) {
    const mouth = landmarks.getMouth();
    drawLandmarkGroup(mouth, color(255, 100, 200), 'USTA');

    // Sprawdzanie czy usta są otwarte
    const mouthHeight = calculateMouthHeight(mouth);
    const center = getCenterPoint(mouth);

    push();
    fill(255);
    stroke(0);
    strokeWeight(2);
    textSize(12);
    text(mouthHeight > 0.03 ? '👄 OTWARTE' : '🤐 ZAMKNIĘTE',
        width - center.x - 50, center.y + 30);
    pop();
}

function drawJawline(landmarks) {
    const jawline = landmarks.getJawOutline();
    drawLandmarkGroup(jawline, color(150, 255, 150), 'SZCZĘKA', false);
}

function drawEyebrows(landmarks) {
    // Lewa brew
    const leftEyebrow = landmarks.getLeftEyeBrow();
    drawLandmarkGroup(leftEyebrow, color(255, 150, 0), null, false);

    // Prawa brew
    const rightEyebrow = landmarks.getRightEyeBrow();
    drawLandmarkGroup(rightEyebrow, color(255, 150, 0), null, false);
}

function drawLandmarkGroup(points, col, label = null, showPoints = true) {
    push();
    noFill();
    stroke(col);
    strokeWeight(2);

    // Rysowanie linii łączących punkty
    beginShape();
    for (let point of points) {
        vertex(width - point.x, point.y); // Odbicie lustrzane
    }
    endShape(CLOSE);

    // Rysowanie punktów
    if (showPoints) {
        fill(col);
        noStroke();
        for (let point of points) {
            circle(width - point.x, point.y, 3);
        }
    }

    pop();
}

function drawFaceBox(detection) {
    const box = detection.detection.box;

    push();
    noFill();
    stroke(0, 255, 0);
    strokeWeight(2);
    // Odbicie lustrzane dla prostokąta
    rect(width - box.x - box.width, box.y, box.width, box.height);
    pop();
}

function drawExpressions(detection) {
    const expressions = detection.expressions;
    const box = detection.detection.box;

    // Znajdź dominującą emocję
    let maxExpression = null;
    let maxValue = 0;

    for (let expr in expressions) {
        if (expressions[expr] > maxValue) {
            maxValue = expressions[expr];
            maxExpression = expr;
        }
    }

    // Mapowanie emocji na polskie nazwy i emoji
    const expressionMap = {
        'neutral': '😐 Neutralna',
        'happy': '😊 Szczęśliwa',
        'sad': '😢 Smutna',
        'angry': '😠 Zła',
        'fearful': '😨 Przestraszona',
        'disgusted': '🤢 Zniesmaczona',
        'surprised': '😲 Zaskoczona'
    };

    if (maxExpression && maxValue > 0.3) {
        push();
        fill(255, 255, 0);
        stroke(0);
        strokeWeight(2);
        textSize(14);
        textAlign(LEFT);
        text(expressionMap[maxExpression] || maxExpression,
            width - box.x - box.width, box.y - 10);
        pop();
    }
}

// Funkcje pomocnicze
function calculateEyeHeight(eyePoints) {
    // Obliczanie wysokości oka (prostokąt otaczający)
    let minY = Infinity, maxY = -Infinity;
    for (let point of eyePoints) {
        if (point.y < minY) minY = point.y;
        if (point.y > maxY) maxY = point.y;
    }
    return (maxY - minY) / height;
}

function calculateMouthHeight(mouthPoints) {
    // Obliczanie wysokości ust
    let minY = Infinity, maxY = -Infinity;
    for (let point of mouthPoints) {
        if (point.y < minY) minY = point.y;
        if (point.y > maxY) maxY = point.y;
    }
    return (maxY - minY) / height;
}

function getCenterPoint(points) {
    let sumX = 0, sumY = 0;
    for (let point of points) {
        sumX += point.x;
        sumY += point.y;
    }
    return {
        x: sumX / points.length,
        y: sumY / points.length
    };
}

function displayDetectionInfo() {
    push();
    fill(255);
    stroke(0);
    strokeWeight(1);
    textSize(16);
    textAlign(LEFT);
    text(`Wykryte twarze: ${detections.length}`, 10, 25);

    if (detections.length > 0) {
        text(`Punkty charakterystyczne: 68`, 10, 50);
    }
    pop();
}

function updateStatus(message) {
    let statusElement = document.getElementById('status');
    if (statusElement) {
        statusElement.textContent = message;
    }
}
