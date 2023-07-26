import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { utils } from "../utils";
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.common.maybePeerInfo({
            // ip: ipInfo.nodeIp,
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

        const argv: TransactionMaker.Transaction.IssueEntityMultiTransactionParams = {
            secret: "upgrade jump sugar congress glare expect other firm morning donate motor pride minute frame amount chimney wood gallery twelve barely dose blame convince enhance",
            fee: "1000000",
            applyBlockHeight: 10,
            remark: { message: "create issueEntity" },
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            entityInfo: {
                entityStructList: [
                    {
                        entityId: "dragonborn00",
                    },
                    {
                        entityId: "dragonborn88",
                        taxAssetPrealnum: "88",
                    },
                ],
                entityFactoryPossessor: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
                entityFactory: {
                    factoryId: "skyrim",
                    entityPrealnum: "1",
                    entityFrozenAssetPrealnum: "10000",
                    purchaseAssetPrealnum: "10000",
                },
            },
        };

        const result1 = await bfmetaTrMaker.transaction.sendIssueEntityMulti(argv);

        console.log(result1);
    } catch (e: any) {
        console.log(e);
    }
})();
