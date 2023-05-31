import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Common.GenerateAccountParams = {
            secret: "qqq",
            secondSecret: "www",
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.common.generateAccount(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
