# Loan EMI Calculator

A small, responsive loan EMI calculator built with React and Vite.

## Features

- Enter loan amount in Indian rupees
- Enter annual interest rate as a percentage
- Enter loan tenure in months
- Validate required fields, positive loan amount, non-negative interest rate, whole-month tenure and supported maximums
- Calculate monthly EMI, total interest and total payment
- Handles a 0% interest rate
- Responsive layout and accessible form labels/error messages

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

For a positive monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate = annual rate / 12 / 100
- `n` = tenure in months

For a 0% interest rate, `EMI = P / n`.

Total payment is `EMI × n`; total interest is `total payment − P`.

## Validation rules

- Loan amount must be greater than 0 and no more than ₹1,00,00,00,000.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a whole number of months between 1 and 600.

## Notes

This is an educational/sample calculator. Actual lender calculations may differ due to fees, payment dates, rounding and lender-specific terms.
# Credit Samadhaan – Loan EMI Calculator

A responsive Loan EMI Calculator built using React and Vite.

## Features
- Enter loan amount, annual interest rate and loan tenure.
- Calculate monthly EMI.
- View total interest and total repayment amount.
- Input validation for incorrect values.
- Interactive loan amount slider.
- Responsive user interface.

## Technologies Used
- React.js
- JavaScript
- CSS
- Vite

## Getting Started

1. Clone the repository:
   `git clone YOUR_GITHUB_REPOSITORY_URL`

2. Navigate to the project folder:
   `cd credit-samadhaan-emi-calculator`

3. Install dependencies:
   `npm install`

4. Start the development server:
   `npm run dev`

5. Open the local URL displayed in the terminal.

## Build
Run `npm run build` to create the production build.

## Note
This calculator provides estimated EMI values. Actual loan payments may vary depending on lender terms, fees and rounding.