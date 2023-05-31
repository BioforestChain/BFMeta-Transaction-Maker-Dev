import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Transaction.IssueEntityFactoryTransactionV1Params = {
            secret: "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost",
            fee: "1000",
            applyBlockHeight: 10,
            remark: { message: "create issueEntityFactory" },
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            factoryInfo: {
                factoryId: "skyrim",
                entityPrealnum: "1",
                entityFrozenAssetPrealnum: "10000",
                purchaseAssetPrealnum: "10000",
            },
            numberOfEffectiveBlocks: 100,
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.transaction.generateIssueEntityFactoryV1(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
