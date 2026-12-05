# IMY's Git - LECP homepage Worker

## How this worker.. works
It sits in front of my git and replaces the `/` page of it.

Styling comes from [LECP-CSS](https://git.imy.com.ly/IMY/LECP-CSS), which is
included as a git submodule at `public/lecp-css`. Homepage-only styles live in
`public/home.css` and load after the framework.

## Clone

```sh
git clone --recurse-submodules <this repo>
```

Already cloned without the submodule? Fetch it:

```sh
git submodule update --init --recursive
```

## Deploy

1. Install Node.js and Wrangler (if not already installed):

   ```sh
   npm install -g wrangler
   ```

2. From this directory, authenticate:

   ```sh
   wrangler login
   ```

3. Check `wrangler.toml`:
   - `git.imy.com.ly` must be your Forgejo hostname.
   - `imy.com.ly` must be the Cloudflare zone containing that hostname.

4. Deploy:

   ```sh
   wrangler deploy
   ```

Make sure the submodule is checked out before deploying; Wrangler uploads the
files under `public/` as-is.

## Update LECP-CSS

```sh
git submodule update --remote public/lecp-css
git commit -am "Update LECP-CSS"
```

## Customize

- Edit `public/index.html` for page content and links.
- Edit `public/home.css` for homepage-only styles.
- Edit `src/index.js` to do more than replace the homepage.

Do not edit files under `public/lecp-css` directly — they belong to the
submodule and will be overwritten on update.
