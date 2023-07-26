import * as fs from "node:fs";
import * as path from "node:path";
import { PARENT_ASSET_TYPE, MACRO_INPUT_TYPE, MACRO_NUMBER_FORMAT } from "@bfmeta/transaction-maker-core";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";

const templateSavePath = path.join(process.cwd(), "templates");

if (!fs.existsSync(templateSavePath)) {
    fs.mkdirSync(templateSavePath, { recursive: true });
}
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

        const template = r2.result;
        const inputs: TransactionMaker.Macro.InputJSON[] = [
            {
                type: MACRO_INPUT_TYPE.ADDRESS,
                name: "qaq",
                keyPath: "recipientId",
            },
            {
                type: MACRO_INPUT_TYPE.SIGNATURE,
                name: "qqq",
                keyPath: "signature",
            },
            {
                type: MACRO_INPUT_TYPE.NUMBER,
                name: "qwq",
                keyPath: "asset.transferAny.amount",
                min: {
                    numerator: "1",
                    denominator: "1",
                },
                max: {
                    numerator: "100",
                    denominator: "1",
                },
                step: {
                    numerator: "20",
                    denominator: "1",
                },
                format: MACRO_NUMBER_FORMAT.STRING,
            },
        ];
        const macroArgv: TransactionMaker.Transaction.MacroTransactionParams = {
            secret,
            fee: "100000",
            applyBlockHeight,
            remark: {
                message: "create macro",
            },
            inputs,
            template,
        };
        const r3 = await bfmetaTrMaker.transaction.generateMacro(macroArgv);
        if (r3.success === false) {
            throw r3.error;
        }
        const r4 = await bfmetaTrMaker.transaction.broadcastTransaction({ transaction: r3.result });
        if (r4.success === false) {
            throw r4.error;
        }
        fs.writeFileSync(
            path.join(templateSavePath, r4.result.signature.slice(0, 8) + ".json"),
            JSON.stringify(
                {
                    macroId: r4.result.signature,
                    template,
                    inputs,
                },
                null,
                4
            )
        );
        console.log(r4.result);
    } catch (error) {
        console.log(error);
    }
})();
