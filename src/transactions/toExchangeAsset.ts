import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { genesisBlockReader } from "../genesisBlockReader";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Transaction.ToExchangeAssetTransactionParams = {
            secret: "upgrade jump sugar congress glare expect other firm morning donate motor pride minute frame amount chimney wood gallery twelve barely dose blame convince enhance",
            fee: "440000",
            applyBlockHeight: 50,
            remark: { message: "create toExchangeAsset" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            toExchangeInfo: {
                toExchangeAsset: genesisBlockReader.CHAIN_ASSET_TYPE,
                toExchangeNumber: "1000",
            },
            beExchangeInfo: {
                beExchangeAsset: genesisBlockReader.CHAIN_ASSET_TYPE,
            },
            exchangeRate: {
                prevWeight: "1",
                nextWeight: "0",
            },
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.transaction.generateToExchangeAsset(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
