# FlavorFleet - Food App

This is a complete food ordering and restaurant management application built with React and powered exclusively by a Manifest backend.

## Features

- **User Authentication**: Secure sign-up and login for diners and restaurant owners.
- **Restaurant Management**: Authenticated owners can create and view their restaurants via a dashboard.
- **Dynamic Data**: All data is fetched and managed using the Manifest SDK.
- **Admin Panel**: A complete, auto-generated admin interface to manage all data, users, and files.
- **Health Check**: A visual indicator shows the status of the backend connection.

## Getting Started

### Prerequisites

- Node.js and npm
- A running Manifest backend instance

### Setup & Running the App

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    The application connects to the Manifest backend URL provided during setup.
    ```bash
    npm run dev
    ```

3.  **Access the application:**
    Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

### Accessing the Admin Panel

-   **URL**: Navigate to the `/admin` path of your deployed Manifest backend URL.
-   **Default Admin Credentials**:
    -   **Email**: `admin@manifest.build`
    -   **Password**: `admin`

### Demo User

To test the owner dashboard, you can use the 'Log in as Demo Owner' button. First, create this user in the admin panel:
- **Email**: `owner@flavorfleet.com`
- **Password**: `password123`
- **Role**: `owner`
