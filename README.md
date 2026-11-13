# Hashan Hirantha - Portfolio Website

Static portfolio website built with HTML5, CSS3, and JavaScript, containerized with Docker & Nginx.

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

