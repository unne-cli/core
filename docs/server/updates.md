# Updates for Computers

Computers don't ask the internet for a new version of UNNE. They ask **your server**, so you decide when your people update.

## Handing out a release

The file with the programs for servers to hand out is not in the 4.0.1 release yet. It will be added there, and the steps will be described here. Until then your server offers no updates, and computers are updated by hand: on Windows run the new [installer](/app/#install), elsewhere [replace the program](/cli/installation#by-hand).

## What happens on computers

- The background service asks the server a minute after it starts and then every 6 hours.
- Nothing is installed until the user runs [`unne update`](/cli/installation#updating), unless they turned on automatic updates on that computer.
- The website offers the same files for download.

## Signature

The programs accept only a release that is signed by UNNE and newer than what is installed, and check every file against it. So a server cannot hand out changed files or an old version, and you cannot add files of your own.
