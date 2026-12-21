// Reference the elements that we will need
const status = document.getElementById("status");
const fileUpload = document.getElementById("file-upload");
const uploadButton = document.getElementById("upload-button");
const imageContainer = document.getElementById("image-container");
const detectorWorker = new Worker(new URL("./detector.worker.js", import.meta.url), {
  type: "module",
});
const startupImages = ["./miam.png", "./angers.jpg"];

let activeRequestId = 0;
let displayedBlobUrl;

fileUpload.addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (!file) return;

  displayImage(URL.createObjectURL(file), file);
});

detectorWorker.addEventListener("message", ({ data }) => {
  if (data.type === "ready") {
    fileUpload.disabled = false;
    uploadButton.classList.remove("disabled", "btn-secondary");
    uploadButton.classList.add("btn-primary");
    uploadButton.setAttribute("aria-disabled", "false");
    uploadButton.textContent = "Choisir une image";
    const startupImage =
      startupImages[Math.floor(Math.random() * startupImages.length)];
    displayImage(new URL(startupImage, import.meta.url).href);
    return;
  }

  if (data.type === "init-error") {
    uploadButton.textContent = "Modèle indisponible";
    status.textContent = `Impossible de charger le modèle : ${data.message}`;
    return;
  }

  if (data.requestId !== activeRequestId) return;

  if (data.type === "detection-error") {
    status.textContent = `Échec de l'analyse : ${data.message}`;
    return;
  }

  if (data.type === "result") {
    status.textContent = `${data.output.length} objet(s) détecté(s).`;
    data.output.forEach(renderBox);
  }
});

detectorWorker.addEventListener("error", (event) => {
  uploadButton.textContent = "Worker indisponible";
  status.textContent = "Le worker n'a pas pu démarrer.";
  console.error(event.message);
});

function displayImage(src, imageFile = src) {
  if (displayedBlobUrl) {
    URL.revokeObjectURL(displayedBlobUrl);
  }

  const image = document.createElement("img");
  image.className = "img-fluid rounded d-block";
  image.src = src;

  displayedBlobUrl = src.startsWith("blob:") ? src : undefined;
  imageContainer.replaceChildren(image);
  activeRequestId += 1;
  status.textContent = "Analyse en cours...";

  detectorWorker.postMessage({
    type: "detect",
    requestId: activeRequestId,
    image: imageFile,
  });
}

// Render a bounding box and label on the image
function renderBox({ box, label }) {
  const { xmax, xmin, ymax, ymin } = box;

  // Generate a random color for the box
  const color =
    "#" +
    Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, 0);

  // Draw the box
  const boxElement = document.createElement("div");
  boxElement.className = "bounding-box";
  Object.assign(boxElement.style, {
    position: "absolute",
    boxSizing: "border-box",
    borderWidth: "2px",
    borderStyle: "solid",
    borderColor: color,
    left: 100 * xmin + "%",
    top: 100 * ymin + "%",
    width: 100 * (xmax - xmin) + "%",
    height: 100 * (ymax - ymin) + "%",
  });

  // Draw label
  const labelElement = document.createElement("span");
  labelElement.textContent = label;
  labelElement.className = "bounding-box-label";
  Object.assign(labelElement.style, {
    color: "white",
    position: "absolute",
    fontSize: "12px",
    marginTop: "-16px",
    marginLeft: "-2px",
    padding: "1px",
    backgroundColor: color,
  });

  boxElement.appendChild(labelElement);
  imageContainer.appendChild(boxElement);
}
