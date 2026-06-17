# Sales Dashboard

A specialized sales analytics solution designed for small to medium-sized retail businesses. This application provides a centralized platform to import historical sales data from Excel files and manage it within a robust PostgreSQL database, enabling store owners to track performance through a custom-built dashboard.

## Key Features

- **Excel Data Integration:** Seamlessly import historical sales records directly from Excel files.
- **Database Management:** Leverages Drizzle ORM to maintain clean, structured historical data in a PostgreSQL environment.
- **Data-Driven Analytics:** Built to provide actionable insights into store performance and sales trends.
- **Responsive Architecture:** Developed with SvelteKit and Tailwind CSS to ensure a professional user experience across devices.

## Technical Specifications

- **Frontend Framework:** SvelteKit
- **Styling:** Tailwind CSS (v4) with Typography and Forms plugins
- **Database Layer:** Drizzle ORM
- **Database Host:** Neon (PostgreSQL)
- **Data Processing:** SheetJS (xlsx)
- **Testing Infrastructure:** Playwright (E2E) and Vitest (Unit)
- **Authentication & Security:** Argon2 for password hashing

## Prerequisites

Before installation, ensure you have the following installed:

- Node.js (version 22 or higher)
- An active Neon PostgreSQL database connection

## Installation

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/migsii/sales-dashboard.git](https://github.com/migsii/sales-dashboard.git)
    cd sales-dashboard
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configuration:**
    Create a `.env` file in the root directory and define the necessary environment variables, including your database connection string.

4.  **Database Setup:**
    Initialize your database schema:

    ```bash
    npm run db:push
    ```

5.  **Development:**
    Start the local development server:
    ```bash
    npm run dev
    ```

## Project Structure

- `src/lib/server/db/`: Contains the database schema definitions and seeding scripts.
- `src/`: Contains the core application routes and components.
- `drizzle.config.ts`: Configuration file for Drizzle ORM.
- `package.json`: Manages project dependencies and automation scripts.

## Quality Assurance

The project includes a comprehensive testing suite to ensure data integrity and application reliability:

- **End-to-End Tests:** `npm run test:e2e`
- **Unit Tests:** `npm run test:unit`

## License

This project is licensed under the MIT License.
