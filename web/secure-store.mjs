const databaseName = 'between-us-world-v2';
const storeName = 'private';
let databasePromise;

function database() {
  databasePromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return databasePromise;
}

async function read(key) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName).objectStore(storeName).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function write(key, value) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).put(value, key);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function encryptionKey() {
  let key = await read('device-key');
  if (!key) {
    key = await crypto.subtle.generateKey({name:'AES-GCM',length:256}, false, ['encrypt','decrypt']);
    await write('device-key', key);
  }
  return key;
}

export async function savePrivate(value) {
  const key = await encryptionKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode(JSON.stringify(value));
  const ciphertext = await crypto.subtle.encrypt({name:'AES-GCM',iv}, key, plaintext);
  await write('session-data', {iv,ciphertext});
}

export async function loadPrivate() {
  const stored = await read('session-data');
  if (!stored) return null;
  const key = await encryptionKey();
  const plaintext = await crypto.subtle.decrypt({name:'AES-GCM',iv:stored.iv}, key, stored.ciphertext);
  return JSON.parse(new TextDecoder().decode(plaintext));
}

export async function erasePrivate() {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).clear();
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
  });
}
