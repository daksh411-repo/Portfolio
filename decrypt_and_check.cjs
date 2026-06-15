const fs = require('fs');
const crypto = require('crypto');

async function checkModel() {
  const encryptedData = fs.readFileSync('public/models/character.enc');
  const iv = encryptedData.slice(0, 16);
  const data = encryptedData.slice(16);

  const passwordBuffer = Buffer.from('Character3D#@');
  const hashedPassword = crypto.createHash('sha256').update(passwordBuffer).digest();
  const key = hashedPassword.slice(0, 32);

  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  // It's possible the original encryptor used no padding or different settings, 
  // but WebCrypto AES-CBC uses PKCS7 padding by default.
  let decrypted;
  try {
    decrypted = Buffer.concat([decipher.update(data), decipher.final()]);
  } catch(e) {
    console.error("Decryption failed:", e);
    return;
  }

  // The JSON chunk is at the start of the GLB. We need to find the length of the JSON chunk.
  // GLB header: magic (4 bytes), version (4 bytes), length (4 bytes)
  // Chunk 0: chunkLength (4 bytes), chunkType (4 bytes), chunkData
  
  const magic = decrypted.readUInt32LE(0);
  if (magic !== 0x46546C67) { console.log("Not a GLB"); return; }
  
  const jsonChunkLength = decrypted.readUInt32LE(12);
  const jsonChunkType = decrypted.readUInt32LE(16);
  if (jsonChunkType !== 0x4E4F534A) { console.log("First chunk not JSON"); return; }
  
  const jsonBuffer = decrypted.subarray(20, 20 + jsonChunkLength);
  const json = JSON.parse(jsonBuffer.toString('utf8'));
  
  console.log("Materials:");
  json.materials.forEach((m, i) => console.log(`[${i}] ${m.name}`));
  
  console.log("\nNodes with meshes:");
  json.nodes.forEach((n, i) => {
    if (n.mesh !== undefined) {
      const mesh = json.meshes[n.mesh];
      const matNames = mesh.primitives.map(p => {
         return p.material !== undefined ? json.materials[p.material].name : "NoMaterial";
      });
      console.log(`Node: ${n.name} | Mesh: ${mesh.name} | Materials: ${matNames.join(', ')}`);
    }
  });
}

checkModel();
