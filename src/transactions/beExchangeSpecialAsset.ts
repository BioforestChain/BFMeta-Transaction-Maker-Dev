import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { genesisBlockReader } from "../genesisBlockReader";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Transaction.BeExchangeSpecialAssetTransactionParams = {
            // secret: "upgrade jump sugar congress glare expect other firm morning donate motor pride minute frame amount chimney wood gallery twelve barely dose blame convince enhance",
            secret: "boost scorpion peanut output undo useful trash burden custom party click offer leisure magnet obscure drop gather blind predict walk since strike thumb minimum",
            fee: "1000",
            applyBlockHeight: 50,
            remark: { message: "create beExchangeSpecialAsset" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            transactionSignature:
                "76a1353627804f450035afb7c2bbf9713252bedd29f41b28ac99da10f1eb4bce5ecdadb7696493207caf0bd6ab3aa816fd05722563ee05597c0c76c8d4b9bd02",
            exchangeSpecialAsset: {
                cipherPublicKeys: [],
                toExchangeSource: genesisBlockReader.CHAIN_MAGIC,
                beExchangeSource: genesisBlockReader.CHAIN_MAGIC,
                toExchangeChainName: genesisBlockReader.CHAIN_NAME,
                beExchangeChainName: genesisBlockReader.CHAIN_NAME,
                toExchangeAsset: `hylq.${genesisBlockReader.CHAIN_NAME}`,
                beExchangeAsset: genesisBlockReader.CHAIN_ASSET_TYPE,
                exchangeNumber: "66666",
                exchangeAssetType: 1,
                exchangeDirection: 0,
            },
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.transaction.generateBeExchangeSpecialAsset(argv);

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
