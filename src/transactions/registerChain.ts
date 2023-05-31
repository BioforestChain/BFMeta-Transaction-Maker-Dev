import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { CERTIFICATE_SAVE_DIR } from "../constants";
import { utils } from "../utils";
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const argv: TransactionMaker.Transaction.RegisterChainTransactionParams = {
            secret: "upgrade jump sugar congress glare expect other firm morning donate motor pride minute frame amount chimney wood gallery twelve barely dose blame convince enhance",
            fee: "1000",
            applyBlockHeight: 15,
            remark: { message: "create registerChain" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            registerCertificate: await utils.getCertificate(CERTIFICATE_SAVE_DIR.REGISTERCHAINS),
        };

        const result = await bfmetaTrMaker.transaction.generateRegisterChain(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
