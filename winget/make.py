#!/usr/bin/env python3
"""Writes the winget manifests of a version 4 release.

    winget/make.py 4.1.1 <folder with unne-windows.zip and UNNE-4.1.1-setup.exe>

The files must be the very ones that are published: their hashes go into the manifests.
"""
import datetime, hashlib, pathlib, sys

SCHEMA = "1.12.0"
version, files = sys.argv[1], pathlib.Path(sys.argv[2])
here = pathlib.Path(__file__).parent
today = datetime.date.today().isoformat()

LOCALE = """Publisher: UNNE
PublisherUrl: https://unne.site
PublisherSupportUrl: https://github.com/unne-cli/core/issues
PrivacyUrl: https://unne.site/privacy
License: MIT
"""
TAGS = """Tags:
  - http
  - reverse-proxy
  - self-hosted
  - tcp
  - tunnel
  - webhook
ReleaseNotesUrl: https://unne.site/changelog
"""

# unne.exe up to 4.1.0 needs VCRUNTIME140.dll, which a clean Windows does not have. Without it the installer of the app
# waits for an answer to "VCRUNTIME140.dll was not found". Later versions carry the runtime themselves.
RUNTIME = """Dependencies:
  PackageDependencies:
    - PackageIdentifier: Microsoft.VCRedist.2015+.x64
""" if version in ("4.0.1", "4.1.0") else ""

PACKAGES = {
    "CLI": {
        "file": "unne-windows.zip",
        "installer": """InstallerType: zip
NestedInstallerType: portable
NestedInstallerFiles:
  - RelativeFilePath: unne-windows\\unne.exe
    PortableCommandAlias: unne
Commands:
  - unne
""",
        "locale": """PackageName: UNNE CLI
PackageUrl: https://unne.site/cli/
ShortDescription: Command line for UNNE, a self-hosted tunnel that publishes local HTTP and TCP services.
Description: |-
  unne publishes local HTTP and TCP services through your own UNNE server.
  A background service can keep the tunnels open from the moment the computer starts.
Moniker: unne
""",
    },
    "App": {
        "file": f"UNNE-{version}-setup.exe",
        # winget knows the silent switches of Inno Setup. The product code is AppId of the installer plus "_is1".
        "installer": """MinimumOSVersion: 10.0.17763.0
InstallerType: inno
Scope: machine
ElevationRequirement: elevatesSelf
UpgradeBehavior: install
ProductCode: '{7C1B6B0E-0C5E-4B7E-9C35-2E4B1D7A40F4}_is1'
""",
        "locale": """PackageName: UNNE 4
PackageUrl: https://unne.site/app/
ShortDescription: Desktop app for UNNE, a self-hosted tunnel that publishes local HTTP and TCP services.
Description: |-
  UNNE publishes local HTTP and TCP services through your own UNNE server.
  The app creates, starts and inspects tunnels. It installs a Windows service, which keeps them open
  when the window is closed.
Moniker: unne-app
""",
    },
}

for name, package in PACKAGES.items():
    path = files / package["file"]
    if not path.is_file():
        sys.exit(f"{path} is missing")
    digest = hashlib.sha256(path.read_bytes()).hexdigest().upper()
    head = f"PackageIdentifier: Unne.{name}\nPackageVersion: {version}\n"
    out = here / "manifests/u/Unne" / name / version
    out.mkdir(parents=True, exist_ok=True)

    def write(suffix, kind, body):
        text = f"# yaml-language-server: $schema=https://aka.ms/winget-manifest.{kind}.{SCHEMA}.schema.json\n"
        text += f"{head}{body}ManifestType: {kind}\nManifestVersion: {SCHEMA}\n"
        (out / f"Unne.{name}{suffix}.yaml").write_text(text, newline="\n")

    write("", "version", "DefaultLocale: en-US\n")
    write(".locale.en-US", "defaultLocale", "PackageLocale: en-US\n" + LOCALE + package["locale"] + TAGS)
    write(".installer", "installer", package["installer"] + RUNTIME + f"""ReleaseDate: {today}
Installers:
  - Architecture: x64
    InstallerUrl: https://github.com/unne-cli/core/releases/download/v{version}/{package["file"]}
    InstallerSha256: {digest}
""")
    print(out)
