declare namespace TransactionMakerDev {
    type SimpleGenesisBlockJson = {
        signature: string;
        asset: {
            genesisAsset: {
                chainName: string;
                assetType: string;
                magic: string;
                bnid: string;
                beginEpochTime: number;
                genesisLocationName: string;
                blockPerRound: number;
                delegates: number;
                forgeInterval: number;
            };
        };
        transactionInfo: {
            transactionInBlocks: [
                {
                    transaction: {
                        type: string;
                        senderId: string;
                        senderPublicKey: string;
                    };
                }
            ];
        };
    };
}
