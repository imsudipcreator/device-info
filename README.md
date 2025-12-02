# @imsudip/device-info

[![NPM](https://img.shields.io/badge/github-repo-blue?logo=github)](https://www.npmjs.com/package/@imsudip/device-info)
[![install size](https://packagephobia.com/badge?p=@imsudip/device-info)](https://packagephobia.com/result?p=@imsudip/device-info)

A lightweight, cross-environment utility library to retrieve **OS**, **CPU**, **Memory**, and **GPU** information.  
Supports **Node.js** (via native `os` module) and **Browser** (via feature detection + WebGL).

Perfect for system dashboards, diagnostics tools, developer utilities, CLI apps, Electron, and performance analytics.

---

## ✨ Features

### ✅ **Node.js OS Information**
Powered by Node's built-in `os` module:
- Architecture (`arch`)
- Platform (`platform`)
- Release (`release`)
- Type (`type`)
- Version (`version`)
- CPUs (`cpus`)
- Total Memory (`totalmem`)
- Free Memory (`freemem`)
- Uptime (`uptime`)
- Hostname (`hostname`)
- Home Directory (`homedir`)
- Temporary Directory (`tmpdir`)
- Endianness (`endianness`)
- Network Interfaces (`networkInterfaces`)
- Load Average (`loadavg`)

### 🧩 **Flexible Imports**
Import exactly the values you need:

```ts
import { GPU, OS } from "@imsudip/device-info";

```

### 📦 Installation

```npm
npm install @imsudip/device-info
```

```yarn
yarn add @imsudip/device-info
```

### 🔧 Usage

```ts
import {
  OS,
  GPU
} from "@imsudip/device-info";

console.log(Hello({ name: "Sudip" }));

console.log("Architecture:", OS.Arch());
console.log("Platform:", OS.Platform());
console.log("CPUs:", OS.CPUs());
console.log("Total Memory:", OS.TotalMem());
console.log("GPU Info:", GPU.getInfo());
```


### 📜 License

MIT © Sudip Mahata

### ⭐ Contributing

Pull requests are welcome!
If you want new features (battery, network, sensors, etc.), feel free to open an issue.

### 🙌 Credits

- Created by [Sudip Mahata](https://github.com/imsudipcreator)


