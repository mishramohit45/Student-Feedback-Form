# Student Feedback Form

A stunning, premium, and fully responsive student feedback form built with HTML, CSS (Glassmorphism), and JavaScript. This project includes a Docker setup for seamless containerization and deployment.

## Preview

![Student Feedback Form UI](preview.bmp)

## Features

- **Premium UI/UX:** Built with modern design aesthetics, featuring dark mode and frosted glass (glassmorphism) effects.
- **Dynamic Backgrounds:** Animated, glowing orb shapes float in the background.
- **Interactive Micro-animations:** Smooth transitions on form focus, hover states, and button clicks.
- **3D Hover Effect:** The form container responds to mouse movement with a subtle 3D tilt effect (desktop only).
- **Custom Inputs:** Beautifully styled dropdowns and a fully functional 5-star rating system.
- **Submission Simulation:** A simulated loading state that transitions into a success message upon submission.
- **Fully Responsive:** Adapts seamlessly to mobile, tablet, and desktop screens.
- **Dockerized:** Ready to deploy using Nginx.

## Technologies Used

- **HTML5:** Semantic markup.
- **CSS3:** Advanced styling, CSS variables, keyframe animations, flexbox.
- **JavaScript (Vanilla):** DOM manipulation, event listeners, and interaction logic.
- **Docker & Nginx:** Lightweight containerization for serving static files.
- **Google Fonts:** Utilizing the 'Inter' typeface.
- **FontAwesome:** For intuitive UI icons.

## How to Run

### Method 1: Using Docker (Recommended)

1. Ensure you have [Docker](https://www.docker.com/) installed on your machine.
2. Open your terminal in the project directory.
3. Build the Docker image:
   ```bash
   docker build -t student-feedback-app .
   ```
   **Screenshot: Docker Build Output**
   ![Docker build output](docker-build.bmp)

4. Run the Docker container:
   ```bash
   docker run -d -p 8080:80 --name feedback-app student-feedback-app
   ```

5. You can verify the container is running by typing `docker ps` in your terminal:
   
   **Screenshot: Docker PS Output**
   ![Terminal output showing docker ps](docker-ps.bmp)

6. You can also view and manage your running container in **Docker Desktop**:

   **Screenshot: Running Container in Docker Desktop**
   ![Docker Desktop running container](docker-desktop.bmp)

7. Open your web browser and navigate to `http://localhost:8080`.

### Method 2: Without Docker (Local Viewing)

Because this is a static frontend project, you can simply open it in your browser:

1. Navigate to the project directory.
2. Double-click on `index.html` to open it in your default web browser.
3. *Alternatively*, if you use VS Code, you can use the **Live Server** extension to serve the files locally.

## Project Structure

```text
├── index.html     # Main HTML structure
├── style.css      # Styling and animations
├── script.js      # Interactivity and form logic
├── Dockerfile     # Docker configuration using Nginx
└── README.md      # Project documentation
```
