import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);
        await bfmetaTrMaker.common.timeCorrecting();
        const r1 = await bfmetaTrMaker.common.maybePeerInfo();
        if (r1.success === false) {
            throw r1;
        }
        const applyBlockHeight = r1.result.maybeHeight;
        const secret =
            "nose install correct solar side latin focus churn mask nominee differ mosquito claw awake glass rare pond clump draw rent fiction muscle razor bacon";
        const promiseResolveArgv: TransactionMaker.Transaction.PromiseResolveTransactionParams = {
            secret,
            recipientId: "cCET2Sxt2LPDhx44wxJ9uhkpviKNrSacvE",
            fee: "100000",
            applyBlockHeight,
            remark: {
                message: "create promiseResolve",
            },
            promiseId: "d4ec18b22892cc88e61e33cb3663d0da9c25fa67bf4152b00ca87ae7df5be7f2f1e3e7e97ce101b5868c4bda98656b6236429e83d12d6c0bd0a43b4eaa1bd800",
            transaction: {} as any,
        };
        const r2 = await bfmetaTrMaker.transaction.sendPromiseResolve(promiseResolveArgv);
        if (r2.success === false) {
            throw r2.error;
        }
        console.log(r2.result);
    } catch (e: any) {
        console.log(e);
    }
})();
