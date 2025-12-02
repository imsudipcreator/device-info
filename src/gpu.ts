import { execSync } from 'child_process';
import os from 'os'

export class GPU {
    static getInfo() {
        try {
            const platform = os.platform();

            if (platform === "win32") return this.getWindowsGPU();
            if (platform === "linux") return this.getLinuxGPU();
            if (platform === "darwin") return this.getMacGPU();

            return { error: "Unsupported OS" };
        } catch (err) {
            return { error: "Could not read GPU info" };
        }
    }

    // ---------- WINDOWS ----------
    static getWindowsGPU() {
        try {
            const output = execSync(
                "wmic path win32_videocontroller get name"
            ).toString();

            const lines = output
                .split("\n")
                .map(x => x.trim())
                .filter(x => x && x !== "Name");

            return { gpus: lines };
        } catch {
            try {
                // Windows 10/11 newer method
                const output = execSync(
                    "powershell \"Get-WmiObject Win32_VideoController | Select-Object -ExpandProperty Name\""
                ).toString();

                const gpus = output.split("\n").filter(x => x.trim());
                return { gpus };
            } catch {
                return { error: "Failed to get GPU info" };
            }
        }
    }

    // ---------- LINUX ----------
    static getLinuxGPU() {
        try {
            const output = execSync("lspci | grep -i 'vga\\|3d\\|display'")
                .toString();

            return { gpus: output.split("\n").filter(x => x.trim()) };
        } catch {
            return { error: "Run: sudo apt install pciutils" };
        }
    }

    // ---------- MACOS ----------
    static getMacGPU() {
        try {
            const output = execSync(
                "system_profiler SPDisplaysDataType"
            ).toString();

            const lines = output.split("\n").map(x => x.trim());
            const models = lines
                .filter(l => l.startsWith("Chipset Model"))
                .map(l => l.replace("Chipset Model: ", ""));

            return { gpus: models };
        } catch {
            return { error: "Failed to fetch macOS GPU info" };
        }
    }
}