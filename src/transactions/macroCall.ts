import { BFMetaTrMaker } from "@bfmeta/transaction-maker-api";
import * as fs from "node:fs";
import * as path from "node:path";
import * as inquirer from "inquirer";

const templateSavePath = path.join(process.cwd(), "templates");

if (!fs.existsSync(templateSavePath)) {
    fs.mkdirSync(templateSavePath, { recursive: true });
}
import { sleep } from "../constants";

(async () => {
    try {
        const bfmetaTrMaker = new BFMetaTrMaker();

        await sleep(1000);
        const r1 = await bfmetaTrMaker.common.maybePeerInfo();
        if (r1.success === false) {
            throw r1;
        }
        const applyBlockHeight = r1.result.maybeHeight;
        const secret =
            "nose install correct solar side latin focus churn mask nominee differ mosquito claw awake glass rare pond clump draw rent fiction muscle razor bacon";
        const templates = fs.readdirSync(templateSavePath);
        if (templates.length === 0) {
            throw new Error(`没有可用的模板`);
        }
        let filename = "";
        while (true) {
            try {
                const result = await inquirer.prompt({
                    type: "rawlist",
                    name: "filename",
                    message: "请选择宏模板",
                    choices: templates,
                });
                filename = result.filename;
                if (filename) {
                    break;
                }
            } catch (e) {
                console.log(e);
            }
        }
        const { template, inputs: defineInputs } = JSON.parse(fs.readFileSync(path.join(templateSavePath, filename), "utf-8"));
        const inputs = {
            qaq: "cKySkYVB4MhWhKczSUmY7WhF638hPx6U8N",
            qwq: "88888",
            qqq: "82b37cd5461c8624d8b7fda89ff3612c32eee7272331b26db407f594c7a750e89a582074bfe83197146fbad32a94b11665795fe8d476554e50ea7a03a99ddc05",
            amount: "10000",
        };
        const r2 = await bfmetaTrMaker.transaction.macroBuildTransaction({
            template,
            defineInputs,
            inputs,
        });
        if (r2.success === false) {
            throw r2.error;
        }
        const r3 = await bfmetaTrMaker.transaction.recombineTransaction({
            secret,
            transaction: r2.result,
        });
        if (r3.success === false) {
            throw r3.error;
        }
        const r4 = await bfmetaTrMaker.transaction.broadcastTransaction({ transaction: r3.result });
        if (r4.success === false) {
            throw r4.error;
        }
        console.log(r4.result);
    } catch (e: any) {
        console.log(e);
    }
})();
