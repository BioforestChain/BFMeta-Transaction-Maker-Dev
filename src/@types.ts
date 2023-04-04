declare namespace TransactionMakerDev {
    type AccountInfo = {
        secret: string;
        address: string;
        publicKey: string;
    };

    type AccountInfos = {
        genesisAccount: AccountInfo;
        delegates: AccountInfo[];
    };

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
