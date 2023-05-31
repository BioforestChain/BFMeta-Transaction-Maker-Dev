import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { sleep } from "../constants";

(async () => {
    try {
        const argv: TransactionMaker.Transaction.AcceptVoteTransactionParams = {
            secret: "scan pass carpet coral pumpkin spell present decrease veteran text flower pioneer top speak jaguar wreck ask always hazard good know gift uncle frost",
            fee: "1000",
            applyBlockHeight: 50,
            remark: { message: "create acceptVote" },
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
        };

        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        const result = await bfmetaTrMaker.transaction.generateAcceptVote(argv);

        if (result.success) {
            const xx = await bfmetaTrMaker.common.calcTransactionMinFee({
                transaction: result.result,
                customMinFeePerByte: {
                    numerator: 1000,
                    denominator: 1000,
                },
            });

            console.log(xx);
        }

        console.log(result);
    } catch (e: any) {
        console.log(e);
    }
})();
