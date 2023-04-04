import * as fs from "node:fs";
import * as path from "node:path";

const configPath = path.join(process.cwd(), "/config/config.json");

export class ConfigReader {
    private __config: TransactionMaker.Server.Config;

    constructor() {
        if (!fs.existsSync(configPath)) {
            throw new Error(`服务端的配置文件不存在，这样会找不到创世块 ${configPath}`);
        }
        this.__config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    }

    get GENESIS_BLOCK_PATH() {
        return this.__config.genesisInfoConfig.genesisBlockPath;
    }

    get config() {
        return this.__config;
    }
}

export const configReader = new ConfigReader();
