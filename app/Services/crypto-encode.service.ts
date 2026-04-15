import { environment } from 'src/environments/environment';
import * as CryptoJS from 'crypto-js';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CryptoEncodeService {
  encryptionKey: any;
  constructor() {
    this.encryptionKey = environment.encr_key;
  }

  encryptRequest(responseBody: any, key: string): string {
    // Generate a random IV
    const iv = CryptoJS.lib.WordArray.random(16);
    // Decode the key from base64
    const decodedKey = CryptoJS.enc.Base64.parse(key);
    // Encrypt the data using AES CBC mode and PKCS7 padding
    const encrypted = CryptoJS.AES.encrypt(
      CryptoJS.enc.Utf8.parse(responseBody),
      decodedKey,
      {
        iv: iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      }
    );
    // Combine the IV and the encrypted data
    const combined = iv.concat(encrypted.ciphertext);
    // Encode the result as base64
    return CryptoJS.enc.Base64.stringify(combined);
  }

  decryptResponse(encryptedString: string, key: string): string {
    // Decode Base64 encoded input and key
    const byteCipherText = CryptoJS.enc.Base64.parse(encryptedString);
    const byteKey = CryptoJS.enc.Base64.parse(key);

    // Extract IV and cipher text from the encrypted input
    const iv = CryptoJS.lib.WordArray.create(byteCipherText.words.slice(0, 4)); // First 16 bytes
    const cipherText = CryptoJS.lib.WordArray.create(
      byteCipherText.words.slice(4)
    ); // Remaining bytes

    const cipherParams = CryptoJS.lib.CipherParams.create({
      ciphertext: cipherText,
    });

    // Decrypt the cipher text using AES
    const decrypted = CryptoJS.AES.decrypt(cipherParams, byteKey, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    // Convert decrypted bytes to a string
    const plainText = decrypted.toString(CryptoJS.enc.Utf8).trim();
    return this.removeNoise(plainText);
  }
  private removeNoise(data: string): string {
    const lastCurlyBrace = data.lastIndexOf('}');
    const lastSquareBracket = data.lastIndexOf(']');
    const lastIndex = Math.max(lastCurlyBrace, lastSquareBracket);

    if (lastIndex !== -1) {
      return data.substring(0, lastIndex + 1);
    }
    return data;
  }
}
