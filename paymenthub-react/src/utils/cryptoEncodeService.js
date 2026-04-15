import { environment } from "../config/environment";
import * as CryptoJS from "crypto-js";

export const cryptoService = {
  encryptionKey: environment.encr_key,

  encryptRequest(responseBody, key) {
    const iv = CryptoJS.lib.WordArray.random(16);
    const decodedKey = CryptoJS.enc.Base64.parse(key);
    const encrypted = CryptoJS.AES.encrypt(
      CryptoJS.enc.Utf8.parse(responseBody),
      decodedKey,
      {
        iv: iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      },
    );
    const combined = iv.concat(encrypted.ciphertext);
    return CryptoJS.enc.Base64.stringify(combined);
  },

  decryptResponse(encryptedString, key) {
    const byteCipherText = CryptoJS.enc.Base64.parse(encryptedString);
    const byteKey = CryptoJS.enc.Base64.parse(key);

    const iv = CryptoJS.lib.WordArray.create(byteCipherText.words.slice(0, 4));
    const cipherText = CryptoJS.lib.WordArray.create(
      byteCipherText.words.slice(4),
    );

    const cipherParams = CryptoJS.lib.CipherParams.create({
      ciphertext: cipherText,
    });

    const decrypted = CryptoJS.AES.decrypt(cipherParams, byteKey, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    const plainText = decrypted.toString(CryptoJS.enc.Utf8).trim();
    return this.removeNoise(plainText);
  },

  removeNoise(data) {
    const lastCurlyBrace = data.lastIndexOf("}");
    const lastSquareBracket = data.lastIndexOf("]");
    const lastIndex = Math.max(lastCurlyBrace, lastSquareBracket);

    if (lastIndex !== -1) {
      return data.substring(0, lastIndex + 1);
    }
    return data;
  },
};
