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
