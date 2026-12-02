const CACHE_NAME = "webp-converter-v1";
const DB_NAME = "webp-converter-db";
const STORE_NAME = "shared-images";

const APP_FILES = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icon.svg"
];

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveSharedImages(files) {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    // Remove previously pending shared images.
    store.clear();

    for (const file of files) {
      if (file.type.startsWith("image/")) {
        store.add({
          file,
          name: file.name || "shared-image"
        });
      }
    }

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => reject(transaction.error);
  });
}

// Install and cache application files.
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    Promise.all([
      self.clients.claim(),
      caches.keys().then(keys =>
        Promise.all(
          keys
            .filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
        )
      )
    ])
  );
});

// Receive images shared from Android.
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method === "POST" &&
    url.origin === self.location.origin &&
    url.pathname === "/"
  ) {
    event.respondWith(handleShare(request));
    return;
  }

  if (
    request.method === "GET" &&
    request.mode === "navigate"
  ) {
    event.respondWith(
      fetch(request).catch(async () => {
        return (
          await caches.match("/index.html") ||
          Response.error()
        );
      })
    );
  }
});

async function handleShare(request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("images");

    const validFiles = files.filter(
      file =>
        file instanceof File &&
        file.type.startsWith("image/") &&
        file.size > 0
    );

    if (!validFiles.length) {
      return Response.redirect("/?shareError=1", 303);
    }

    await saveSharedImages(validFiles);

    return Response.redirect("/?shared=1", 303);

  } catch (error) {
    console.error("Share handling failed:", error);

    return Response.redirect("/?shareError=1", 303);
  }
}
