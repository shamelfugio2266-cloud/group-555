# CICT Capstone UI Prototype: Booking & Scheduling

Welcome to your Capstone UI Prototype! This starter repository is pre-configured with **React, Vite, Tailwind CSS**, and a **Mock Database Architecture** using `localStorage`.

This template is specifically designed for Service-Based architectures (e.g., Clinics, Salons, Studios, Government Appointments). It features an intelligent calendar that automatically hides time slots once they have been booked to prevent schedule conflicts.

## Step 1: Installation & Setup

1. **Create Your Repository:** Click the green **"Use this template"** button at the top of this GitHub repository to create a copy in your own group's account.

2. **Clone to Your Machine:** Open your terminal and run:
   ```bash
   git clone [paste-your-new-repo-url-here]

   Open in VS Code: Open the newly cloned folder in VS Code.

3. **Install Dependencies:** Open the VS Code Integrated Terminal (Ctrl + ~). Ensure your terminal path is inside the project folder, then run:

Bash
npm install

## Step 2: Running the Server
1. **Start the Development Server:** Run the following command in your terminal:

Bash
npm run dev
2. **View the Application:** Hover over or click the http://localhost:5173 link in your terminal to open the template in your browser.

## Step 3: Testing the Conflict-Prevention Flow

To understand the core scheduling engine, you must test the booking conflict logic. Use the built-in mock accounts (admin@book.com / admin123 and client@book.com / user123).

1. **Log In as a Client:** Click "Login" in the top right and sign in using the Client Account credentials.

2. **Book a Slot:** Go to the Services catalog and choose "Medical Consultation". Select tomorrow's date, and book the 09:00 AM slot.

3. **Attempt a Double-Book:** Go back to the catalog and try to book the exact same service for the exact same date. Notice that the 09:00 AM slot has disappeared from the available times!

4. **Log Out:** Click the red Logout button to clear your session.

5. **Log In as Admin:** Log back in using the Admin Account credentials. Access the "Admin Panel" in the navigation.

6. **Process the Booking:** Find the appointment you just created. Change the status from "Pending" to "Confirmed". The system will organize the tables by upcoming dates automatically.

## Step 4: Customizing Your Template
Now that the conflict engine works, it is time to customize the architecture for your specific capstone title.

1. **Change the Services:** Open src/api/serviceCatalog.js and replace the default services with the exact services your capstone client provides.

2. **Adjust Operating Hours:** Open src/api/bookingService.js. You will see an array named TIME_SLOTS. Change these text strings to match your client's actual operating hours (e.g., change it to 30-minute intervals if needed).

3. **Customize the Form:** Open src/pages/BookingForm.jsx. If your capstone client needs specific data (like "Patient Age" or "Vehicle Type"), add new <input> fields to the form and update the bookingData object to save them.