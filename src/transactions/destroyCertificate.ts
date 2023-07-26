import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import { CERTIFICATE_TYPE } from "@bfmeta/transaction-maker-core";
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);

        await bfmetaTrMaker.common.timeCorrecting({});

        const r1 = await bfmetaTrMaker.common.maybePeerInfo({});
        if (r1.success === false) {
            throw r1;
        }

        const argv: TransactionMaker.Transaction.DestroyCertificateTransactionParams = {
            secret: "upgrade jump sugar congress glare expect other firm morning donate motor pride minute frame amount chimney wood gallery twelve barely dose blame convince enhance",
            fee: "2000",
            applyBlockHeight: 10,
            remark: { message: "create destroyCertificate" },
            recipientId: "cLrUCNAWPyPH96bqqC3JQXZ3CtsvvXmNj1",
            accountLastRoundInfo: {
                txCount: 0,
                equity: "8888888888888",
            },
            certificateInfo: {
                certificateId: "36:88888888",
                type: CERTIFICATE_TYPE.DESTROY_BY_APPLICANT,
            },
        };

        const r2 = await bfmetaTrMaker.transaction.generateDestroyCertificate(argv);
        if (r2.success === false) {
            throw r2;
        }

        const r3 = await bfmetaTrMaker.transaction.sendDestroyCertificate(argv);
        console.log(r3);
    } catch (e: any) {
        console.log(e);
    }
})();
