import type * as $ from "hotscript";
import { MACRO_INPUT_TYPE } from "@bfmeta/transaction-maker-core";
import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
type $ToUserInputs<T> = $.Call<
    $.Objects.MapValues<
        $.Match<
            [
                /// 数字类型
                $.Match.With<{ type: MACRO_INPUT_TYPE.NUMBER | MACRO_INPUT_TYPE.CALC | "number" | "calc" }, string | number | bigint>,
                $.Match.With<MACRO_INPUT_TYPE.NUMBER | MACRO_INPUT_TYPE.CALC | "number" | "calc", string | number | bigint>,
                /// 二进制类型类型
                $.Match.With<{ type: MACRO_INPUT_TYPE.SIGNATURE | "signature" }, string | Uint8Array>,
                $.Match.With<MACRO_INPUT_TYPE.SIGNATURE | "signature", string | Uint8Array>,
                /// 文本类型
                $.Match.With<{ type: MACRO_INPUT_TYPE | "text" | "address" | "signature" | "number" | "calc" }, string>,
                $.Match.With<MACRO_INPUT_TYPE | "text" | "address" | "signature" | "number" | "calc", string>
            ]
        >
    >,
    T
>;
type $ToCallInputs<T> = $.Call<
    $.Objects.MapValues<
        $.Match<
            [
                /// 文本类型
                $.Match.With<{ type: MACRO_INPUT_TYPE | "text" | "address" | "signature" | "number" | "calc" }, string>,
                $.Match.With<MACRO_INPUT_TYPE | "text" | "address" | "signature" | "number" | "calc", string>
            ]
        >
    >,
    T
>;
type $DefineInputs = {
    [name: string]: MACRO_INPUT_TYPE | Omit<TransactionMaker.Macro.InputJSON, "name">;
};

// type user_inputs = $ToUserInputs<{
//     a: MACRO_INPUT_TYPE.ADDRESS;
//     c: MACRO_INPUT_TYPE.NUMBER;
//     b: { type: MACRO_INPUT_TYPE.NUMBER; format: "literal" };
//     xx: MACRO_INPUT_TYPE.SIGNATURE;
// }>;
// type call_inputs = $ToCallInputs<{
//     a: MACRO_INPUT_TYPE.ADDRESS;
//     c: MACRO_INPUT_TYPE.NUMBER;
//     b: { type: MACRO_INPUT_TYPE.NUMBER; format: "literal" };
//     xx: MACRO_INPUT_TYPE.SIGNATURE;
// }>;

/**合约定义工具 */
export class ContractHelper {
    readonly apis = new BFMetaTrMaker();
    async defineMacro<DS extends $DefineInputs, T extends TransactionMaker.TransactionJSON>(
        argv: TransactionMaker.Transaction.TransactionCommonParamsWithoutRecipientId,
        defineInputs: DS,
        builder: (inputs: $ToCallInputs<DS>) => Promise<T>
    ) {
        const macroInputs: TransactionMaker.Macro.InputJSON[] = [];
        const fackCallInputs = {} as any;
        /// 生成 macroInputs，填充临时参数 fackCallInputs
        for (const key in defineInputs) {
            const defineInput = defineInputs[key];
            let macroInput: TransactionMaker.Macro.InputJSON;
            if (typeof defineInput === "string") {
                macroInput = {
                    name: key,
                    type: defineInput,
                    keyPath: key,
                } as any;
            } else {
                macroInput = {
                    ...defineInput,
                    name: key,
                } as any;
            }
            macroInputs.push(macroInput);
            switch (macroInput.type) {
                case MACRO_INPUT_TYPE.ADDRESS:
                    fackCallInputs[key] = "xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF";
                    break;
                case MACRO_INPUT_TYPE.SIGNATURE:
                    fackCallInputs[key] =
                        "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff";
                    break;
                case MACRO_INPUT_TYPE.TEXT:
                    fackCallInputs[key] = "hello world";
                    break;
                case MACRO_INPUT_TYPE.NUMBER:
                case MACRO_INPUT_TYPE.CALC:
                    fackCallInputs[key] = "2020202020";
                    break;
            }
        }
        const macroTemplate = await builder(fackCallInputs);
        const result = await this.apis.transaction.generateMacro({
            template: macroTemplate,
            inputs: macroInputs,
            ...argv,
        });
        if (!result.success) {
            throw result.error;
        }
        return result.result;
    }
    async useMacro<MIS extends TransactionMaker.Macro.InputJSON[]>(
        argv: TransactionMaker.Transaction.TransactionCommonParamsWithoutRecipientId,
        macroId: string,
        inputs: $ToCallInputs<MIS>
    ) {
        const result = await this.apis.transaction.generateMacroCall({
            macroId,
            inputs,
            ...argv,
            transaction: {} as any,
        });
        if (!result.success) {
            throw result.error;
        }
        return result.result;
    }

    async user1() {
        const apis = new BFMetaTrMaker();
        const r1 = await apis.common.maybePeerInfo();
        if (r1.success === false) {
            throw r1;
        }
        const secret =
            "nose install correct solar side latin focus churn mask nominee differ mosquito claw awake glass rare pond clump draw rent fiction muscle razor bacon";
        /// 1. 定义一个交易模板
        const marcoTrs = await this.defineMacro(
            {
                secret,
                fee: "100000",
                applyBlockHeight: r1.result.maybeHeight,
            },
            {
                sender: MACRO_INPUT_TYPE.ADDRESS,
                signature: MACRO_INPUT_TYPE.SIGNATURE,
                amount: { type: MACRO_INPUT_TYPE.NUMBER, keyPath: "xxx." },
            },
            async (inputs) => {
                /**
                 * 这里基于参数的类型，只是直接提供一些虚假的字段，这种写法只是更加符合人的思维自觉，以未是真的在创建函数
                 */
                const res = await apis.transaction.generateTransferAny({
                    secret,
                    senderId: inputs.sender,
                    signature: inputs.signature,
                    amount: inputs.amount,
                } as any);
                if (!res.success) {
                    throw res.error;
                }
                return res.result;
            }
        );
        /// 广播，等待交易被确认
        const result = await apis.transaction.broadcastTransaction({ transaction: marcoTrs });

        console.log(result);
        // await result.waitConfirm();
    }
    // async user2() {
    //     const marco = await useMacro(await import("./macro/defi.json"));
    //     const macroCallResult = await marco({
    //         sender: "xxxxx",
    //         /// signature 类型的字段默认是可缺省的，不填不会异常
    //     })
    //         /// 执行签名
    //         .sign("your private key");
    //     /// 广播，等待交易被确认
    //     const result = await broadcastTransaction(macroCallResult);
    //     await result.waitConfirm();
    // }
}
