# Signing In

```bash
unne login app.example.com
```

1. The terminal shows a code of eight characters and opens the website.
2. Sign in on the website, if you haven't yet, and type the code.
3. The website shows the device that is asking: its name, system and IP address. If it is your computer, press **Connect**.
4. The terminal says `Signed in to … as …`.

The code works for 10 minutes. If you did not start a sign-in yourself, press **Do not connect**.

## The server

The domain of the website is enough. `unne` asks the website where computers connect, and if there is no answer it tries ports 8443 and 443.

| Command | Server |
| --- | --- |
| `unne login` | UNNE's own server |
| `unne login app.example.com` | Another server |
| `unne login app.example.com:9000` | Another server at exactly this port |

If the server has a certificate from a private authority, name that authority's file:

```bash
unne login app.example.com --ca company-ca.pem
```

## One sign-in, one computer

Each sign-in makes one **device**, and it works only on the computer that used it first. If the token or the whole folder is copied to another computer, the server refuses it with `wrong_device`, and the attempt is written to the server's log. Sign in on the other computer with a new code.

- Commands in a terminal and the background service share one device.
- Signing in again to the same account replaces the computer's old device.
- On macOS and Linux each user of the computer has their own sign-in. On Windows the sign-in belongs to the computer.

## Signing out

```bash
unne logout
```

This closes the tunnels and forgets the sign-in. The saved tunnels stay and open again after the next sign-in.

If you lost a computer, open **My devices** on the website and press **Revoke**. It is disconnected at once.
