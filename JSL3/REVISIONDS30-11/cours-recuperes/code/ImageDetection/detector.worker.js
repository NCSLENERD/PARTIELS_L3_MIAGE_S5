import { pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.2.1";

let detector;
let detectionQueue = Promise.resolve();

try {
  detector = await pipeline("object-detection", "Xenova/detr-resnet-50", {
    dtype: "q8",
  });
  self.postMessage({ type: "ready" });
} catch (error) {
  self.postMessage({
    type: "init-error",
    message: error instanceof Error ? error.message : String(error),
  });
}

self.addEventListener("message", ({ data }) => {
  if (data.type !== "detect" || !detector) return;

  detectionQueue = detectionQueue.then(() => detect(data));
});

async function detect({ image, requestId }) {
  const isBlob = image instanceof Blob;
  const imageSource = isBlob ? URL.createObjectURL(image) : image;

  try {
    const output = await detector(imageSource, {
      threshold: 0.5,
      percentage: true,
    });
    self.postMessage({ type: "result", requestId, output });
  } catch (error) {
    self.postMessage({
      type: "detection-error",
      requestId,
      message: error instanceof Error ? error.message : String(error),
    });
  } finally {
    if (isBlob) URL.revokeObjectURL(imageSource);
  }
}
