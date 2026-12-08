# Credit Samadhaan – Loan EMI Calculator

A simple, responsive Loan EMI Calculator built using **React.js and Vite**. This application helps users calculate their monthly loan EMI, total interest and total repayment amount based on their loan details.

## Features

- Enter loan amount in Indian Rupees (INR).
- Enter annual interest rate as a percentage.
- Enter loan tenure in months.
- Calculate monthly EMI instantly.
- View total interest and total repayment amount.
- Interactive loan amount slider.
- Input validation with clear error messages.
- Supports 0% interest rate calculations.
- Responsive and user-friendly interface.
- Accessible form labels and validation messages.

## Technologies Used

- **Frontend:** React.js
- **Programming Language:** JavaScript
- **Styling:** CSS
- **Build Tool:** Vite

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 18 or above
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd credit-samadhaan-emi-calculator
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite, usually:

   `http://localhost:5173`

## Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## EMI Calculation Formula

For a positive monthly interest rate, the EMI is calculated using:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:

- **P** = Principal loan amount
- **r** = Monthly interest rate (Annual rate / 12 / 100)
- **n** = Loan tenure in months

For a 0% interest rate:

`EMI = P / n`

Additional calculations:

- **Total Payment** = EMI × Number of Months
- **Total Interest** = Total Payment − Principal Amount

## Validation Rules

- Loan amount must be greater than ₹0 and not exceed ₹1,00,00,00,000.
- Annual interest rate must be between 0% and 100%.
- Loan tenure must be a whole number between 1 and 600 months.
- Required fields must not be left empty.
- Invalid inputs display appropriate validation messages.

## Project Structure

```text
credit-samadhaan-emi-calculator/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Note

This is an educational/sample EMI calculator. Actual loan repayment amounts may vary depending on lender-specific terms, fees, payment dates and rounding methods.

## Author

Abhishek Potghan