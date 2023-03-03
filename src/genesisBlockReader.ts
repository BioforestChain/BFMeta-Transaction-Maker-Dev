import * as fs from "node:fs";
import * as path from "node:path";
import { configReader } from "./configReader";

const DELEGATE_BASE_TYPE = "BSE-02";

export class GenesisBlockReader {
    private __genesisBlock: TransactionMakerDev.SimpleGenesisBlockJson;

    constructor() {
        const genesisBlockPath = path.join(process.cwd(), configReader.GENESIS_BLOCK_PATH);

        if (!fs.existsSync(genesisBlockPath)) {
            throw new Error(`创世块不存在 ${genesisBlockPath}`);
        }
        this.__genesisBlock = JSON.parse(fs.readFileSync(genesisBlockPath, "utf-8"));
    }

    get genesiBlock() {
        return this.__genesisBlock;
    }

    get SIGNATURE() {
        return this.__genesisBlock.signature;
    }

    get CHAIN_MAGIC() {
        return this.__genesisBlock.asset.genesisAsset.magic;
    }

    get CHAIN_NAME() {
        return this.__genesisBlock.asset.genesisAsset.chainName;
    }

    get CHAIN_ASSET_TYPE() {
        return this.__genesisBlock.asset.genesisAsset.assetType;
    }

    get GENESIS_DELEGATES() {
        return this.__genesisBlock.transactionInfo.transactionInBlocks
            .filter((tib) => tib.transaction.type.includes(DELEGATE_BASE_TYPE))
            .map((tib) => {
                return {
                    address: tib.transaction.senderId,
                    publicKey: tib.transaction.senderPublicKey,
                };
            });
    }
}

export const genesisBlockReader = new GenesisBlockReader();
