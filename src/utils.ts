import * as fs from "node:fs";
import * as path from "node:path";
import * as crypto from "node:crypto";
import * as readline from "node:readline";

const blobsTempsRootPath = path.join(process.cwd(), "blobs_temps");
const certificateRootPath = path.join(process.cwd(), "/certificates");

export class Utils {
    getSha256BlobInfo(filePath: string, minusOrPlusSize = 0) {
        const sourcePath = path.join(process.cwd(), filePath);
        if (!fs.existsSync(blobsTempsRootPath)) {
            fs.mkdirSync(blobsTempsRootPath, { recursive: true });
        }
        const stat = fs.statSync(sourcePath);
        if (minusOrPlusSize === 0) {
            const hash = crypto.createHash("sha256").update(fs.readFileSync(sourcePath)).digest().toString("hex");
            fs.copyFileSync(sourcePath, path.join(blobsTempsRootPath, hash));
            return { hash, size: stat.size };
        } else {
            const size = stat.size + minusOrPlusSize;
            if (size < 0) {
                throw new Error(`${filePath} minusOrPlusSize ${minusOrPlusSize} 太大`);
            }
            const fd = fs.openSync(sourcePath, "r+");
            const buffer = Buffer.alloc(size);
            const readBytes = fs.readSync(fd, buffer, 0, size, 0);
            const hash = crypto.createHash("sha256").update(buffer.slice(0, readBytes)).digest().toString("hex");
            fs.writeFileSync(path.join(blobsTempsRootPath, hash), buffer.slice(0, readBytes));
            return { hash, size };
        }
    }

    async getCertificate<T>(saveDir: string) {
        const rootPath = path.join(certificateRootPath, saveDir);
        if (!fs.existsSync(rootPath)) {
            fs.mkdirSync(rootPath, { recursive: true });
        }
        const certificates = fs.readdirSync(rootPath);
        if (certificates.length === 0) {
            throw new Error(`凭证不存在 ${rootPath}`);
        }
        console.log(`请选择凭证:`);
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
        const migrateCertificate: T = JSON.parse(fs.readFileSync(path.join(rootPath, certificates[index]), "utf-8"));
        return migrateCertificate;
    }
}

export const utils = new Utils();
