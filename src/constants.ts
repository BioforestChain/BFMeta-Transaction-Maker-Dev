export const enum CERTIFICATE_SAVE_DIR {
    MIGRATEASSETS = "migrateAssets",
    REGISTERCHAINS = "registerChains",
}

export const TO_CHAIN_INFO: TransactionMaker.CrossChain.ChainBaseInfo = {
    chainName: "ccchain",
    magic: "VFPFI",
    genesisBlockSignature: "a4edc644fedd8360c681f6d01e6cd4143a44e45d007c0d28a119f4b45854a20b62cc60cc5bd9edf36be2c75a3f7da7b2eefec69f2bc09479113ea1833f008f08",
};

export function sleep(ms: number) {
    return new Promise((cb) => setTimeout(cb, ms));
}

function getWords() {
    let words = "-_";
    for (let i = 0; i < 10; i++) {
        words += i;
    }
    const buf1 = Buffer.allocUnsafe(26);
    const buf2 = Buffer.allocUnsafe(26);
    for (let i = 0; i < 26; i++) {
        buf1[i] = i + 97;
        buf2[i] = i + 65;
    }
    words += buf1.toString("ascii") + buf2.toString("ascii");
    return words;
}

export function getRandomCertificateId(onChainHeight?: number, len?: number) {
    const suffixLen = len || Math.ceil(Math.random() * 100);
    const prefix = onChainHeight || Math.ceil(Math.random() * 10 ** 8);
    const words = getWords();
    let suffix = "";
    for (let i = 0; i < suffixLen; i++) {
        suffix += words[Math.floor(Math.random() * words.length)];
    }
    return `${prefix}:${suffix}`;
}
