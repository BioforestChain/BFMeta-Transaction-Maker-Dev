import { EXCHANGE_DIRECTION, SPECIAL_ASSET_TYPE } from "@bfmeta/transaction-maker-core";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { genesisBlockReader } from "../genesisBlockReader";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Transaction.ToExchangeSpecialAssetTransactionParams = {
            // secret: "boost scorpion peanut output undo useful trash burden custom party click offer leisure magnet obscure drop gather blind predict walk since strike thumb minimum",
            secret: "upgrade jump sugar congress glare expect other firm morning donate motor pride minute frame amount chimney wood gallery twelve barely dose blame convince enhance",
            fee: "1000",
            applyBlockHeight: 50,
            remark: { message: "create toExchangeSpecialAsset" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            toExchangeInfo: {
                toExchangeAsset: `hylq.${genesisBlockReader.CHAIN_NAME}`,
            },
            beExchangeInfo: {
                beExchangeAsset: genesisBlockReader.CHAIN_ASSET_TYPE,
            },
            exchangeNumber: "66666",
            exchangeAssetType: SPECIAL_ASSET_TYPE.LOCATION_NAME,
            exchangeDirection: EXCHANGE_DIRECTION.ASSET_FROM_SENDER,
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.transaction.generateToExchangeSpecialAsset(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
