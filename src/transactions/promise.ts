import { PARENT_ASSET_TYPE } from "@bfmeta/transaction-maker-core";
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
        const tranferArgv: TransactionMaker.Transaction.TransferAnyTransactionParams = {
            secret,
            fee: "10000",
            applyBlockHeight,
            remark: {
                message: "create transferAny",
            },
            assetInfo: {
                parentAssetType: PARENT_ASSET_TYPE.ASSETS,
                assetType: "BFMTEST",
                amount: "100000000",
            },
            recipientId: "cCET2Sxt2LPDhx44wxJ9uhkpviKNrSacvE",
        };
        const r2 = await bfmetaTrMaker.transaction.generateTransferAny(tranferArgv);
        if (r2.success === false) {
            throw r2.error;
        }
        const promiseArgv: TransactionMaker.Transaction.PromiseTransactionParams = {
            secret,
            recipientId: "cCET2Sxt2LPDhx44wxJ9uhkpviKNrSacvE",
            fee: "100000",
            applyBlockHeight,
            remark: {
                message: "create promise",
            },
            transaction: r2.result,
        };
        const r3 = await bfmetaTrMaker.transaction.sendPromise(promiseArgv);
        if (r3.success === false) {
            throw r3.error;
        }
        console.log(r3.result);
    } catch (e: any) {
        console.log(e);
    }
})();
