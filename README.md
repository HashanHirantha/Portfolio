# Hashan Hirantha - Portfolio Website

Static portfolio website built with HTML5, CSS3, and JavaScript, ready for **GitHub Pages** (with custom `.me` domain support) and containerized deployment via **Docker & Nginx**.

---

## 🌐 Deploying on GitHub Pages

1. Push the `main` branch to GitHub (`git push origin main`).
2. Open your repository on GitHub (`HashanHirantha/Portfolio`) → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically deploy the static portfolio bundle on every push to `main` (and can also be triggered manually from **Actions → Deploy Portfolio to GitHub Pages → Run workflow**).
5. Your site will be live at `https://hashanhirantha.github.io/Portfolio/`.

### Connecting a `.me` Domain (GitHub Student Developer Pack)

1. Claim your free 1-year `.me` domain through **GitHub Education → Namecheap (`nc.me`)**.
2. In your GitHub repo **Settings → Pages → Custom domain**, enter your `.me` domain (for example `yourdomain.me`) and click **Save**.
3. In **Namecheap → Domain List → Manage → Advanced DNS**, remove default parking/URL redirect records and add:
   - **4 `A` records** (`Host: @`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **4 `AAAA` records** (`Host: @`, IPv6): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - **1 `CNAME` record** (`Host: www`): `hashanhirantha.github.io`
4. Wait for DNS propagation, then enable **Enforce HTTPS** in **Settings → Pages**.

---

## 💻 Running Locally

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

---

## 🐳 Running with Docker

### Option 1: Using Docker Compose (Recommended)

1. **Start the container in the background:**
   ```bash
   docker-compose up -d --build
   ```

2. **Open the website in your browser:**
   [http://localhost:8080](http://localhost:8080)

3. **Stop the container:**
   ```bash
   docker-compose down
   ```

---

### Option 2: Using Docker CLI Directly

1. **Build the Docker image:**
   ```bash
   docker build -t portfolio-website .
   ```

2. **Run the container:**
   ```bash
   docker run -d -p 8080:80 --name portfolio-app --restart unless-stopped portfolio-website
   ```

3. **View running containers:**
   ```bash
   docker ps
   ```

4. **Stop and remove container:**
   ```bash
   docker stop portfolio-app
   ```
   ```bash
   docker rm portfolio-app
   ```

---

## ⚙️ Configuration

- **Port:** The container maps port `8080` on the host to port `80` in the container. If you want it on port `80` or `3000`, adjust the `ports` section in `docker-compose.yml` or the `-p` argument in `docker run`.
- **Nginx Config:** Optimized with gzip compression, asset caching, and security headers in `nginx.conf`.

