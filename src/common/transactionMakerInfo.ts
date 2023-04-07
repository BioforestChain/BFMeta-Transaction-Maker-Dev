import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        const result = await bfmetaTrMaker.common.transactionMakerInfo();
        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
