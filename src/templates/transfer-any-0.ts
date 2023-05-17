import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";

export default {
    title: "transfer-any-0",
    template: {
        version: 1,
        type: "BFMTEST-BFMETATEST-AST-13",
        senderId: "cEAXDkaEJgWKMM61KYz2dYU1RfuxbB8Ma",
        senderPublicKey: "4bda2c5366b10e709c560e846e4041d355446c910dd6238e418092af5736c227",
        rangeType: 0,
        range: [],
        fee: "10000",
        timestamp: 17003625,
        fromMagic: "SJ3JU",
        toMagic: "SJ3JU",
        applyBlockHeight: 1,
        effectiveBlockHeight: 40501,
        signature: "41ad2ace5a3087b1922035cbb05349d62c67fd0212b5534e88de9afb98e9f42d99ca223140d581a91230bd50daa6381f070f2d60fcbe870e26bd5cdd20b38f07",
        remark: {
            message: "create transferAny",
        },
        asset: {
            transferAny: {
                sourceChainName: "bfmetatest",
                sourceChainMagic: "SJ3JU",
                parentAssetType: 5,
                assetType: "BFMTEST",
                amount: "100000000",
            },
        },
        nonce: 0,
        recipientId: "cCET2Sxt2LPDhx44wxJ9uhkpviKNrSacvE",
        storageKey: "assetType",
        storageValue: "BFMTEST",
    } as TransactionMaker.TransactionJSON<any>,
    inputs: [
        {
            type: "address",
            name: "senderId",
            keyPath: "senderId",
        },
        {
            name: "applyBlockHeight",
            type: "number",
            format: "literal",
        },
        {
            name: "effectiveBlockHeight",
            type: "number",
            format: "literal",
        },
        {
            type: "signature",
            name: "signature",
            keyPath: "signature",
        },
        {
            type: "number",
            name: "amount",
            keyPath: "asset.transferAsset.amount",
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
            format: "string",
        },
    ],
} as const;
