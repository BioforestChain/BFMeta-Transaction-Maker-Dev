import { PARENT_ASSET_TYPE } from "@bfmeta/transaction-maker-core";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { utils } from "../utils";
import { sleep } from "../constants";

(async () => {
    try {
        const config: TransactionMaker.Api.ConfigOptions = {
            ips: ["127.0.0.1:8888"],
            requestTimeout: 10000,
        };

        const ipInfo: TransactionMaker.IpInfo = {
            ip: "127.0.0.1:8888",
            nodeIp: "127.0.0.1",
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        await bfmetaTrMaker.common.timeCorrecting({
            ip: ipInfo.nodeIp,
        });

        const result = await bfmetaTrMaker.common.maybePeerInfo({
            ip: ipInfo.nodeIp,
        });

        if (!result.success) {
            throw result;
        }

        const blobInfo = utils.getSha256BlobInfo("/assets/sh.log");
        const seedResult = await bfmetaTrMaker.common.generateBlobSeed(blobInfo);

        if (!seedResult.success) {
            console.log(seedResult);
            return;
        }

        const argv: TransactionMaker.Transaction.TransferAnyTransactionParams = {
            secret: "nose install correct solar side latin focus churn mask nominee differ mosquito claw awake glass rare pond clump draw rent fiction muscle razor bacon",
            // secondSecretInfo: {
            //     useOld: false,
            //     secondSecret: "i am the future",
            // },
            fee: "300000000",
            applyBlockHeight: result.result.maybeHeight,
            remark: {
                message: "create transferAny",
                blobSeed: seedResult.result,
            },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            assetInfo: {
                parentAssetType: PARENT_ASSET_TYPE.ASSETS,
                assetType: "BFMTEST",
                amount: "1000",
            },
            recipientId: "cCET2Sxt2LPDhx44wxJ9uhkpviKNrSacvE",
        };

        // const result = await bfmetaTrMaker.transaction.generateTransferAny(argv, ipInfo.ip);

        // if (result.success) {
        //     const resp = await bfmetaTrMaker.transaction.broadcastTransaction({
        //         transaction: result.result,
        //         ip: ipInfo.nodeIp,
        //     });
        //     if (resp.success) {
        //         console.log(resp.result);
        //     } else {
        //         console.log(resp);
        //     }
        // } else {
        //     console.log(result);
        // }

        const result1 = await bfmetaTrMaker.transaction.sendTransferAny(argv, ipInfo);
        console.log(result1);
    } catch (e: any) {
        console.log(e);
    }
})();
