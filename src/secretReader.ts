import * as fs from "node:fs";
import * as path from "node:path";
import { genesisBlockReader } from "./genesisBlockReader";

export class SecretReader {
    private __genesisAccount: TransactionMakerDev.AccountInfo;
    private __genesisDelegates: TransactionMakerDev.AccountInfo[];

    constructor() {
        const chainAssetType = genesisBlockReader.CHAIN_ASSET_TYPE.toLowerCase();
        const filePath = path.join(process.cwd(), `/genesisInfos/${chainAssetType.toLowerCase()}-allAccount-testnet.json`);
        if (!fs.existsSync(filePath)) {
            throw new Error(`密码文件不存在`);
        }
        const accountInfos: TransactionMakerDev.AccountInfos = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        this.__genesisAccount = accountInfos.genesisAccount;
        this.__genesisDelegates = accountInfos.delegates;
    }

    get genesisAccount() {
        return this.__genesisAccount;
    }

    get genesisDelegates() {
        return this.__genesisDelegates;
    }
}

export const secretReader = new SecretReader();
