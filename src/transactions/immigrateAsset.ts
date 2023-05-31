import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { CERTIFICATE_SAVE_DIR, TO_CHAIN_INFO } from "../constants";
import { utils } from "../utils";
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);
        const genesisSecret =
            "nose install correct solar side latin focus churn mask nominee differ mosquito claw awake glass rare pond clump draw rent fiction muscle razor bacon";
        const result = await bfmetaTrMaker.migrateCertificate.toAuthSignatureMigrateCertificate({
            authSecret: genesisSecret,
            migrateCertificate: await utils.getCertificate(CERTIFICATE_SAVE_DIR.MIGRATEASSETS),
        });

        if (!result.success) {
            throw result;
        }
        const argv: TransactionMaker.Transaction.EmigrateAssetTransactionParams = {
            secret: "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost",
            fee: "1000",
            fromMagic: TO_CHAIN_INFO.magic,
            applyBlockHeight: 50,
            remark: { message: "create immigrateAsset" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
            migrateCertificate: result.result,
        };

        const result2 = await bfmetaTrMaker.transaction.generateImmigrateAsset(argv);

        console.log(result2);
    } catch (e: any) {
        console.log(e);
    }
})();
