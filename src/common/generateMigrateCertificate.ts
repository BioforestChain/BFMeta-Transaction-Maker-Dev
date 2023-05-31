import * as fs from "node:fs";
import * as path from "node:path";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { PARENT_ASSET_TYPE } from "@bfmeta/transaction-maker-core";
import { genesisBlockReader } from "../genesisBlockReader";
import { TO_CHAIN_INFO } from "../constants";

const certificateRootPath = path.join(process.cwd(), "/certificates/migrateAssets");
import { sleep } from "../constants";

(async () => {
    try {
        if (!fs.existsSync(certificateRootPath)) {
            fs.mkdirSync(certificateRootPath, { recursive: true });
        }

        const generatorSecret =
            "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost";

        const argv: TransactionMaker.CrossChain.GenerateMigrateCertificateParams = {
            senderSecret:
                "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost",
            // senderSecondSecret: "qaq",
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
            toChainInfo: TO_CHAIN_INFO,
            assetInfo: {
                parentAssetType: PARENT_ASSET_TYPE.ASSETS,
                assetType: genesisBlockReader.CHAIN_ASSET_TYPE,
            },
            assetPrealnum: "10000",
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.migrateCertificate.generateMigrateCertificate(argv);
        if (!result.success) {
            throw result;
        }
        const result2 = await bfmetaTrMaker.migrateCertificate.fromAuthSignatureMigrateCertificate({
            authSecret: generatorSecret,
            migrateCertificate: result.result,
        });
        if (!result2.success) {
            throw result2;
        }
        const savePath = path.join(
            certificateRootPath,
            `${genesisBlockReader.CHAIN_MAGIC.toLowerCase()}-${genesisBlockReader.CHAIN_NAME.toLowerCase()}-${genesisBlockReader.CHAIN_ASSET_TYPE.toLowerCase()}.json`
        );
        fs.writeFileSync(savePath, JSON.stringify(result2.result, null, 4));
        console.log(`生成资产迁移凭证完成，前往 ${savePath} 获取`);
    } catch (e: any) {
        console.log(e);
    }
})();
