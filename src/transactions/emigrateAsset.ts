import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { CERTIFICATE_SAVE_DIR, TO_CHAIN_INFO } from "../constants";
import { utils } from "../utils";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Transaction.EmigrateAssetTransactionParams = {
            secret: "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost",
            fee: "1000",
            toMagic: TO_CHAIN_INFO.magic,
            // toMagic: "22A30",
            applyBlockHeight: 50,
            remark: { message: "create emigrateAsset" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
            migrateCertificate: await utils.getCertificate(CERTIFICATE_SAVE_DIR.MIGRATEASSETS),
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.transaction.generateEmigrateAsset(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
