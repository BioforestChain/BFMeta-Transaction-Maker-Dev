import * as fs from "node:fs";
import * as path from "node:path";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { genesisBlockReader } from "../genesisBlockReader";

const certificateRootPath = path.join(process.cwd(), "/certificates/registerChains");
import { sleep } from "../constants";

(async () => {
    try {
        if (!fs.existsSync(certificateRootPath)) {
            fs.mkdirSync(certificateRootPath, { recursive: true });
        }

        const genesisBlock = genesisBlockReader.genesiBlock;
        const { signature, asset } = genesisBlock;
        const { genesisAsset } = asset;
        const argv: TransactionMaker.Common.GenerateRegisterChainCertificateParams = {
            generatorSecret:
                "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost",
            // generatorSecondSecret: "www",
            genesisBlockInfo: {
                genesisBlockSignature: signature,
                chainName: genesisAsset.chainName,
                assetType: genesisAsset.assetType,
                magic: genesisAsset.magic,
                bnid: genesisAsset.bnid as any,
                beginEpochTime: genesisAsset.beginEpochTime,
                genesisLocationName: genesisAsset.genesisLocationName,
                blockPerRound: genesisAsset.blockPerRound,
                delegates: genesisAsset.delegates,
                forgeInterval: genesisAsset.forgeInterval,
                genesisDelegates: genesisBlockReader.GENESIS_DELEGATES,
            },
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.common.generateRegisterChainCertificate(argv);
        if (result.success) {
            const savePath = path.join(
                certificateRootPath,
                `${genesisBlockReader.CHAIN_MAGIC.toLowerCase()}-${genesisBlockReader.CHAIN_NAME.toLowerCase()}-${genesisBlockReader.CHAIN_ASSET_TYPE.toLowerCase()}.json`
            );
            fs.writeFileSync(savePath, JSON.stringify(result.result, null, 4));
            console.log(`生成注册链凭证完成，前往 ${savePath} 获取`);
        } else {
            console.log(result);
        }
    } catch (e: any) {
        console.log(e);
    }
})();
