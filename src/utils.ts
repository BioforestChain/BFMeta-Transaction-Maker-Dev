import * as fs from "node:fs";
import * as path from "node:path";
import * as crypto from "node:crypto";
import * as readline from "node:readline";

const blobsTempsRootPath = path.join(process.cwd(), "blobs_temps");
const certificateRootPath = path.join(process.cwd(), "/certificates");

export class Utils {
    getSha256BlobInfo(filePath: string) {
        const sourcePath = path.join(process.cwd(), filePath);
        if (!fs.existsSync(blobsTempsRootPath)) {
            fs.mkdirSync(blobsTempsRootPath, { recursive: true });
        }
        const stat = fs.statSync(sourcePath);
        const hash = crypto.createHash("sha256").update(fs.readFileSync(sourcePath)).digest().toString("hex");
        fs.copyFileSync(sourcePath, path.join(blobsTempsRootPath, hash));
        return { hash, size: stat.size };
    }

    async getMigrateAssetCertificate() {
        const rootPath = path.join(certificateRootPath, "migrateAssets");
        const certificates = fs.readdirSync(rootPath);
        if (certificates.length === 0) {
            throw new Error(`跨链凭证不存在 ${rootPath}`);
        }
        console.log(`请选择要迁入的凭证:`);
        for (let i = 0; i < certificates.length; i++) {
            console.log(`${i}: ${certificates[i]}`);
        }
        const getCertificateIndex = () => {
            return new Promise((resolve, reject) => {
                const rl = readline.createInterface({
                    input: process.stdin,
                    output: process.stdout,
                    crlfDelay: Infinity,
                });
                rl.question("请输入凭证的序号: ", (answer) => {
                    rl.close();
                    return resolve(answer);
                });
            });
        };
        let index = 0;
        while (true) {
            const inputIndex = Number(await getCertificateIndex());
            if (Number.isNaN(inputIndex)) {
                continue;
            }
            if (inputIndex >= certificates.length) {
                continue;
            }
            index = inputIndex;
            break;
        }

        const migrateCertificate: TransactionMaker.MigrateCertificateJSON = JSON.parse(fs.readFileSync(path.join(rootPath, certificates[index]), "utf-8"));
        return migrateCertificate;
    }

    async getRegisterChainCertificate() {
        const rootPath = path.join(certificateRootPath, "registerChains");
        const certificates = fs.readdirSync(rootPath);
        if (certificates.length === 0) {
            throw new Error(`注册凭证不存在 ${rootPath}`);
        }
        console.log(`请选择要注册的链的凭证:`);
        for (let i = 0; i < certificates.length; i++) {
            console.log(`${i}: ${certificates[i]}`);
        }
        const getCertificateIndex = () => {
            return new Promise((resolve, reject) => {
                const rl = readline.createInterface({
                    input: process.stdin,
                    output: process.stdout,
                    crlfDelay: Infinity,
                });
                rl.question("请输入凭证的序号: ", (answer) => {
                    rl.close();
                    return resolve(answer);
                });
            });
        };
        let index = 0;
        while (true) {
            const inputIndex = Number(await getCertificateIndex());
            if (Number.isNaN(inputIndex)) {
                continue;
            }
            if (inputIndex >= certificates.length) {
                continue;
            }
            index = inputIndex;
            break;
        }

        const migrateCertificate: TransactionMaker.RegisterChainCertificateJSON = JSON.parse(
            fs.readFileSync(path.join(rootPath, certificates[index]), "utf-8")
        );
        return migrateCertificate;
    }
}

export const utils = new Utils();
