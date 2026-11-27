# MiniStore — React E-Commerce Project

MiniStore is a beginner-friendly e-commerce web application built with React. It demonstrates component-based development, client-side routing, API data fetching, and responsive UI design using Bootstrap.

The project uses JSON Server as a mock REST API to retrieve product information from a local `db.json` file.

## 📸 Project Screenshot

![MiniStore Products Page](screenshots/products-page.png)

## ✨ Features

- Responsive navigation bar using Bootstrap.
- Multiple pages with React Router.
- Product data fetched from a mock REST API.
- Dynamic product cards rendered using JavaScript `map()`.
- Product name, image, price, category, and description.
- Loading and error handling while fetching data.
- Responsive product grid for mobile, tablet, and desktop screens.
- CSS hover effects for product cards and images.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap
- React Router DOM
- JSON Server
- Vite
- REST API and JSON

## 📂 Project Structure

```text
mini-store/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── screenshots/
│   └── products-page.png
├── db.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project on your computer.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Navigate to the project folder

```bash
cd mini-store
```

Use your actual folder name if it is different.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the mock API server

Open a terminal in the project folder and run:

```bash
json-server db.json --port 8001
```

The product API should be available at:

```text
http://localhost:8001/products
```

### 5. Start the React development server

Open a second terminal in the same project folder and run:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

**Important:** Keep both servers running while using the application.

## 🧠 React Concepts Practiced

- **Components:** Organizing the application into reusable UI components.
- **React Router:** Navigating between pages without full-page reloads.
- **useState:** Managing product data, loading state, and error state.
- **useEffect:** Fetching product data when the Products page loads.
- **fetch():** Sending an HTTP request to the mock API.
- **map():** Rendering a product card for each product object.
- **Conditional rendering:** Displaying loading and error messages.
- **Responsive design:** Adapting the product grid to different screen sizes.

## 🔗 API Endpoint

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/products` | Retrieve all products |

The API endpoints are served locally by JSON Server.

## 🎯 Learning Objectives

This project helped me practise fetching API data in React, managing component state, using React Router, displaying dynamic data, and designing a responsive user interface.

It is a learning project and uses JSON Server as a mock backend rather than a production e-commerce API.

## 👨‍💻 Author

**Hariharan V**

GitHub: [Hharan03](https://github.com/Hharan03)
