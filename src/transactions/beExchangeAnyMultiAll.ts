import { PARENT_ASSET_TYPE } from "@bfmeta/transaction-maker-core";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { genesisBlockReader } from "../genesisBlockReader";
import { secretReader } from "../secretReader";
import { sleep } from "../constants";

(async () => {
    try {
        const genesisDelegates = secretReader.genesisDelegates;
        const recipientId = genesisDelegates[12].address;
        const secret = genesisDelegates[16].secret;
        const taxCollector = genesisDelegates[11].address;
        const taxCollector1 = genesisDelegates[15].address;

        const toExchangeInfos: {
            toExchangeParentAssetType: PARENT_ASSET_TYPE;
            toExchangeAssetType: string;
            toExchangeAssetPrealnum: string;
            taxInformation?: {
                taxCollector: string;
                taxAssetPrealnum: string;
            };
        }[] = [
            {
                toExchangeParentAssetType: PARENT_ASSET_TYPE.ASSETS,
                toExchangeAssetType: "LLQ",
                toExchangeAssetPrealnum: "1000",
            },
        ];
        for (let i = 0; i < 5; i++) {
            toExchangeInfos.push({
                toExchangeParentAssetType: PARENT_ASSET_TYPE.ENTITY,
                toExchangeAssetType: "m_skyrim_dragonborn" + (i < 10 ? "0" + i : i),
                toExchangeAssetPrealnum: "1",
                taxInformation: {
                    taxCollector,
                    taxAssetPrealnum: "1000000000",
                },
            });
        }
        const beExchangeInfos: {
            beExchangeParentAssetType: PARENT_ASSET_TYPE;
            beExchangeAssetType: string;
            beExchangeAssetPrealnum: string;
            taxInformation?: {
                taxCollector: string;
                taxAssetPrealnum: string;
            };
        }[] = [
            {
                beExchangeParentAssetType: PARENT_ASSET_TYPE.ASSETS,
                beExchangeAssetType: genesisBlockReader.CHAIN_ASSET_TYPE,
                beExchangeAssetPrealnum: "1000",
            },
        ];
        for (let i = 0; i < 5; i++) {
            beExchangeInfos.push({
                beExchangeParentAssetType: PARENT_ASSET_TYPE.ENTITY,
                beExchangeAssetType: "m_biohazard_leon" + (i < 10 ? "0" + i : i),
                beExchangeAssetPrealnum: "1",
                taxInformation: {
                    taxCollector: taxCollector1,
                    taxAssetPrealnum: "1000000000",
                },
            });
        }

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result1 = await bfmetaTrMaker.common.maybePeerInfo({});

        if (!result1.success) {
            throw result1;
        }

        const argv: TransactionMaker.Transaction.BeExchangeAnyMultiAllTransactionParams = {
            secret,
            fee: "200000",
            applyBlockHeight: result1.result.maybeHeight,
            remark: { message: "create beExchangeAnyMultiAll" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            transactionSignature:
                "60007affa52d8b1ae88196b8d31318148831d7372b9bd7fb8f6328e4b5d9c6894a07e7acc8e5ddc7e2ac0add7c50c88b9b30e8af95664ee51914d6458bd28b0f",

            toExchangeInfos,
            beExchangeInfos,
            recipientId,
        };

        const result = await bfmetaTrMaker.transaction.sendBeExchangeAnyMultiAll(argv);

        if (result.success) {
            console.log(result.result);
        } else {
            console.log(result.error);
        }

        // console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
