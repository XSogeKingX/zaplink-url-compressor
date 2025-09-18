# 🔗 ZAPLINK – URL Shortener & Analytics Platform

ZAPLINK is a full-stack web application that allows users to shorten long URLs into manageable, shareable links. Beyond just shortening, it provides a dashboard with powerful analytics to track the performance of each link, offering valuable insights into user engagement.



---

## ✨ Features

* **Dynamic URL Shortening:** Quickly convert long, cumbersome URLs into short and clean `zap.link/` style links using a custom REST API.
* **Click Analytics Dashboard:** Track every click on your shortened links. Visualize data with insightful graphs showing metrics like click-through rates, geographic location of clicks, and traffic over time.
* **Robust REST API:** The backend, powered by **Spring Boot**, provides a secure and scalable API for link creation, redirection, and retrieving analytical data.
* **Responsive Frontend:** A clean and modern user interface built with **React** and styled with **Tailwind CSS**, ensuring a seamless experience on both desktop and mobile devices.
* **Persistent Storage:** All link data and click metrics are reliably stored and managed using an **Oracle 10g XE** database.

---

## 🛠️ Tech Stack

* **Backend:** Spring Boot (Java)
* **Frontend:** React, Tailwind CSS
* **Database:** Oracle 10g XE
* **APIs:** RESTful APIs

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### **Prerequisites**
* JDK 8+
* Maven
* Node.js & npm
* An active Oracle 10g XE instance

### **Installation**

1.  **Clone the repo**
    ```sh
    git clone <CLONE_URL>
    ```
2.  **Backend Setup**
    * Navigate to the `backend` directory.
    * Update the `application.properties` file with your Oracle DB credentials.
    * Run the Spring Boot application: `mvn spring-boot:run`
3.  **Frontend Setup**
    * Navigate to the `frontend` directory.
    * Install NPM packages: `npm install`
    * Start the development server: `npm start`

Your application should now be running locally!