# winget manifests

| Package | Installs | Command |
|---------|----------|---------|
| `Unne.CLI` | only the `unne` command line, from `unne-windows.zip` | `winget install Unne.CLI` |
| `Unne.App` | the desktop app and its Windows service, with an installer that asks for administrator rights | `winget install Unne.App` |

Neither is in the Windows Package Manager yet. The submissions of 3.2.3
([CLI](https://github.com/microsoft/winget-pkgs/pull/457188), [App](https://github.com/microsoft/winget-pkgs/pull/457189))
passed the automatic checks, but were closed because there was no privacy policy (`PrivacyUrl`, repository policy 1.5.1).

## Submitting version 4

1. Publish the release. Its files must not change afterwards: the manifests hold their hashes.
2. Check that https://unne.site/privacy opens and still says what the programs do.
3. Write the manifests from the published files:

   ```bash
   winget/make.py 4.1.1 <folder with unne-windows.zip and UNNE-4.1.1-setup.exe>
   ```

4. On Windows, for each package:

   ```powershell
   winget validate --manifest winget\manifests\u\Unne\CLI\4.1.1
   winget settings --enable LocalManifestFiles   # once, as administrator
   winget install --manifest winget\manifests\u\Unne\CLI\4.1.1
   ```

   Also try `winget uninstall`.
5. Open one pull request per package to microsoft/winget-pkgs, named `New package: Unne.CLI version 4.1.1`.
   Answer moderators within a few days: a silent pull request is closed automatically.

The files under `manifests` up to 3.2.3 are the old submissions.
