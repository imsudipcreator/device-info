import os from "os";

export class OS {
    // ⚡ Basic info
    static Arch() {
        return os.arch();
    }

    static Platform() {
        return os.platform();  // linux, win32, darwin
    }

    static Type() {
        return os.type();   // Linux, Darwin, Windows_NT
    }

    static Release() {
        return os.release();
    }

    static Version() {
        return os.version();
    }

    static CPUs() {
        return os.cpus();
    }

    static Endianness() {
        return os.endianness(); // BE or LE
    }

    // ⚡ Memory
    static TotalMem() {
        return os.totalmem();
    }

    static FreeMem() {
        return os.freemem();
    }

    // ⚡ Network
    static NetworkInterfaces() {
        return os.networkInterfaces();
    }

    // ⚡ User info
    static UserInfo() {
        return os.userInfo();
    }

    // ⚡ Paths
    static Homedir() {
        return os.homedir();
    }

    static Tmpdir() {
        return os.tmpdir();
    }

    static Hostname() {
        return os.hostname();
    }

    // ⚡ System uptime
    static Uptime() {
        return os.uptime();
    }

    // ⚡ Newer Node features
    static Machine() {
        if (os.machine) return os.machine(); // Node 18+
        return null;
    }

    static LoadAvg() {
        return os.loadavg(); // [1m, 5m, 15m]
    }

    // ⚡ Combined info (optional)
    static OS() {
        return {
            arch: this.Arch(),
            platform: this.Platform(),
            type: this.Type(),
            release: this.Release(),
            version: this.Version(),
            cpus: this.CPUs(),
            endianness: this.Endianness(),
            totalmem: this.TotalMem(),
            freemem: this.FreeMem(),
            loadavg: this.LoadAvg(),
            network: this.NetworkInterfaces(),
            user: this.UserInfo(),
            homedir: this.Homedir(),
            tmpdir: this.Tmpdir(),
            hostname: this.Hostname(),
            uptime: this.Uptime(),
            machine: this.Machine()
        };
    }
}
