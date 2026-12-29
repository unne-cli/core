# Identity Provider

People can sign in to the website with accounts they already have, through any provider that speaks **OpenID Connect**, such as Keycloak, Authentik or your company's own. The app and `unne login` use the website, so this covers them too.

## Set it up

1. Register a client at the provider. The redirect address is

   ```
   https://app.example.com/api/v1/auth/oidc/callback
   ```

2. Add a section to [`server.toml`](/server/configuration):

   ```toml
   [oidc]
   name = "Company ID"
   issuer = "https://id.example.org"
   client_id = "unne"
   client_secret = "…"
   sign_up = true
   admins = { claim = "roles", any_of = ["unne-admin"] }
   members = { claim = "roles", any_of = ["unne-user"] }
   ```

3. The file now holds a secret, so let only root and the server's user read it. Then restart the server.

The sign-in page gets the button **Sign in with Company ID**.

## Settings

| Name | Default | |
| --- | --- | --- |
| `name` | required | What the button says |
| `issuer` | required | The provider's address, exactly as it calls itself. Starts with `https://` |
| `client_id` | required | |
| `client_secret` | none | Leave it out for a public client. PKCE is used either way |
| `scopes` | `["openid", "profile", "email"]` | Must have `openid` |
| `sign_up` | `false` | Make an account at the first sign-in |
| `admins` | none | Who is an administrator |
| `members` | none | Who may come in at all, besides administrators. Without it, everyone who has an account here |

`admins` and `members` look at one claim about the person. It may be a text, a list, or an object whose keys are the values. A dot goes deeper: `realm_access.roles`.

## Who gets in

The server looks for the account in this order:

1. The one this person signed in to before.
2. One with the same email, if the provider says that the email is confirmed.
3. A new one, if `sign_up` is on or the person is an administrator by `admins`.

Otherwise the website says that the account has no access. With `sign_up` off, add clients [by hand](/server/users) with their email first.

New accounts get the limits and tunnel types from [Settings](/server/admin-panel#settings).

## Roles

With `admins` the provider decides the role at every sign-in, and it can no longer be changed on the website for people who came through the provider. Without `admins` you give roles on the website. The last administrator with access keeps the role in any case.

## Sessions

A session lasts one day, so a change at the provider reaches UNNE within a day. It does not disconnect computers that are signed in already: to stop someone at once, [turn off their access](/server/users#turning-access-off).

## Passwords

A password still works next to the provider. If clients should not use one, turn off **Password sign-in** under **Settings**. Administrators who have a password keep it as a way in when the provider is down, so leave at least one such account.
