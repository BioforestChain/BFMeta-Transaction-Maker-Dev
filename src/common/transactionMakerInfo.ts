import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.common.transactionMakerInfo();
        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
