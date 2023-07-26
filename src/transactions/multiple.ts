import { PARENT_ASSET_TYPE, GIFT_DISTRIBUTION_RULE } from "@bfmeta/transaction-maker-core";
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
        const giftArgv: TransactionMaker.Transaction.GiftAnyTransactionParams = {
            secret,
            fee: "100000000",
            applyBlockHeight,
            remark: { message: "create giftAny" },
            assetInfo: {
                parentAssetType: PARENT_ASSET_TYPE.ASSETS,
                assetType: "BFMTEST",
                amount: "100000000",
            },
            totalGrabableTimes: 1,
            giftDistributionRule: GIFT_DISTRIBUTION_RULE.RANDOM,
        };
        const r3 = await bfmetaTrMaker.transaction.generateGiftAny(giftArgv);
        if (r3.success === false) {
            throw r3.error;
        }
        const multipleArgv: TransactionMaker.Transaction.MultipleTransactionParams = {
            secret,
            fee: "100000",
            applyBlockHeight,
            remark: {
                message: "create multiple",
            },
            transactions: [r2.result, r3.result],
        };
        const r4 = await bfmetaTrMaker.transaction.sendMultiple(multipleArgv);
        if (r4.success === false) {
            throw r4.error;
        }
        console.log(r4.result);
    } catch (e: any) {
        console.log(e);
    }
})();
