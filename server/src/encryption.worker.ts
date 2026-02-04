import { parentPort, workerData } from 'worker_threads';
import crypto from 'crypto';

function simulateHeavyEncryption(data: any): any {
    // Return encrypted result
    return {
        encrypted: crypto.pbkdf2Sync('secret', 'salt', 500000, 64, 'sha512'),
        timestamp: Date.now(),
    };
}

// Process the data and send result back to main thread
const encryptedData = simulateHeavyEncryption(workerData);
parentPort?.postMessage(encryptedData);