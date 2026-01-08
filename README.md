# Project notes
### Getting Started

#### Development Mode
Current tested and supported version of `Node.js` is `22.12.0`.
To start the application in development mode with Vite:

1. Install dependencies with `npm install`
2. Start the development server with `npm run dev`
3. Open http://localhost:5173 (default) in your browser
4. Run tests with `npm run test`


## Project Description

This is a **Payment Form Application** built with React, TypeScript, and Vite. The application provides a user-friendly
interface for creating payment transactions with comprehensive validation and internationalization support.

![Payment Form](src/assets/public/images/paymentform.png)

### Lighthouse Score
Lighthouse scores when serving project production build
![Lighthouse Score](src/assets/public/images/lighthouse.png)

### Key Features

- **Payment Form with Validation**: Create payments with payer account selection, payee IBAN input, payee name, payment
  purpose, and amount fields
- **IBAN Validation**: Client-side and API-based IBAN validation with real-time formatting
- **Multi-language Support**: Internationalization (i18n) with dynamic language switching
- **Account Balance Checking**: Prevents transactions exceeding available account balance
- **Currency Formatting**: Locale-aware currency display using Intl API
- **MUI Components**: Material-UI based custom form components with React Hook Form integration

### Test Coverage
![Test Coverage](src/assets/public/images/testcoverage.png)

### Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI)
- **Form Management**: React Hook Form
- **Validation**: Zod schema validation
- **Internationalization**: i18next with react-i18next
- **Testing**: Vitest with @testing-library/react and @testing-library/jest-dom
- **Code Quality**: ESLint
