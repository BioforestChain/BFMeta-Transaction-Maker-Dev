import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Common.VerifyPublicKeyParams = {
            publicKey: "66147aafdeeb0f6f1fa6019fc8e9218b834a658712fbee756db9330b7ddc0d40",
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.common.verifyPublicKey(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
