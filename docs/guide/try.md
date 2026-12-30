# Try It on One Computer

`unns dev` runs a complete server on your own computer. You need no domain, no certificate and no setup.

1. Download the archive for your system ([Windows](https://github.com/unne-cli/core/releases/download/v4.1.0/unne-windows.zip), [macOS](https://github.com/unne-cli/core/releases/download/v4.1.0/unne-macos.tar.gz), [Linux](https://github.com/unne-cli/core/releases/download/v4.1.0/unne-linux-x86_64.tar.gz)), unpack it and open a terminal in its folder. It holds `unne`, `unns` and the website in `web`.

   On macOS allow the programs to run first:

   ```bash
   xattr -c unne unns && chmod +x unne unns
   ```

   On Windows write `.\unne` and `.\unns` instead of `./unne` and `./unns`. If Windows says that `VCRUNTIME140.dll` was not found, install the [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vc14/vc_redist.x64.exe).

2. Start the server and leave this window open:

   ```bash
   ./unns dev
   ```

   It prints the administrator's password, a ready `unne login …` command, and the address of a sample site on port 3000. The same text is kept in `unne-dev/access.txt`.

3. In a second window run that `unne login …` command (with `./` in front), then:

   ```bash
   ./unne http 3000 --subdomain shop
   ```

4. Open `http://shop.localhost:8080`. This is the site from port 3000, but it came through the server and the tunnel. The terminal shows each request:

   ```
     http://shop.localhost:8080  ->  localhost:3000

     Ctrl+C to stop

   20:41:24  GET     /                                        200       1 ms  1.4 kB
   ```

5. Open `http://localhost:8080` and sign in as `admin` to see the website.

::: tip
Use Chrome or Edge here. Safari may not open addresses such as `shop.localhost`.
:::

::: warning
`unns dev` listens only on your computer and is only for trying things out. For real work [install a server](/server/installation).
:::

## Options

| Option | Default | |
| --- | --- | --- |
| `--dir` | `unne-dev` | Where it keeps its data |
| `--http-port` | `8080` | Port of the website and of HTTP tunnels |
| `--agent-port` | `8443` | Port that `unne` connects to |
| `--web` | `web` next to the program | Folder with the website |
