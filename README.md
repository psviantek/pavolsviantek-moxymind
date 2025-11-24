# pavolsviantek-moxymind Playwright Tests (TypeScript)

A comprehensive automated UI test suite for [saucedemo.com](https://www.saucedemo.com/) using Playwright and TypeScript with Page Object Model architecture.

## 🎯 Overview

This project contains automated end-to-end tests that cover the complete e-commerce workflow of the SauceDemo application, including login, inventory browsing, cart management, and checkout processes. The tests are designed to validate critical user journeys and ensure the application's core functionality works as expected.

## ✅ Test Coverage

### 1. Authentication Tests (`login.spec.ts`)
- **Valid login/logout flow** - Ensures users can authenticate and access protected features
- **Invalid credentials handling** - Validates proper error messaging for incorrect passwords
- **Locked user account handling** - Verifies appropriate error handling for restricted accounts

### 2. Inventory Management Tests (`inventory.spec.ts`)
- **Product detail viewing** - Users can view detailed product information
- **Add/remove items from cart** - Core shopping cart functionality
- **Cart badge updates** - Real-time cart count updates
- **Product sorting** - Name and price sorting in ascending/descending order
- **Navigation between pages** - Seamless movement between inventory and product details

### 3. Complete Checkout Flow Tests (`cart.spec.ts`)
- **Full purchase workflow** - End-to-end order completion
- **Cart management** - Adding/removing items, quantity validation
- **Checkout process** - User information entry, order review
- **Order cancellation** - Ability to cancel at various stages
- **Order confirmation** - Successful purchase completion

## 🏗️ Architecture

The project follows the **Page Object Model (POM)** design pattern for maintainable and scalable test automation:

```
├── pages/                     # Page Object Model classes
│   ├── BasePage.ts           # Base class with common functionality
│   ├── LoginPage.ts          # Login page interactions
│   ├── InventoryPage.ts      # Product listing and details
│   ├── CartPage.ts           # Shopping cart management
│   ├── CheckoutPage.ts       # Checkout form handling
│   ├── CheckoutOverviewPage.ts # Order review and completion
│   ├── Constants.ts          # Selectors, URLs, and test data
│   └── models/               # Data models and interfaces
│       ├── ItemCardModel.ts
│       ├── CartItemModel.ts
│       ├── CheckoutUserModel.ts
│       └── CheckoutOverviewModel.ts
├── tests/                    # Test specification files
├── playwright.config.ts      # Playwright configuration
└── secrets.env              # Environment variables (credentials)
```

### Key Design Principles

- **Page Object Model**: Each page has its own class with methods for interactions
- **Inheritance**: `BasePage` provides common functionality like cart badge validation
- **Type Safety**: Full TypeScript implementation with interfaces for data models
- **Environment Configuration**: Secure credential management via environment variables
- **Reusable Components**: Modular design for easy maintenance and extension

## 🛠️ Tech Stack

- **[Playwright](https://playwright.dev/)** - Modern web testing framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[ESLint](https://eslint.org/)** + **[Prettier](https://prettier.io/)** - Code quality and formatting
- **[dotenv](https://www.npmjs.com/package/dotenv)** - Environment variable management

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pavolsviantek-moxymind
   ```

2. **Install dependencies**
   ```bash
   npm install
   npm install dotenv
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Set up environment variables**
   
   Create a `secrets.env` file in the root directory:
   ```env
   STANDARD_USER=standard_user
   LOCKED_OUT_USER=locked_out_user
   STANDARD_PASSWORD=secret_sauce
   INCORRECT_PASSWORD=wrong_password
   ```

## 🎮 Running Tests

### Run all tests
```bash
npm test
# or
npx playwright test
```

### Run specific test files
```bash
# Login tests only
npx playwright test login.spec.ts

# Inventory tests only
npx playwright test inventory.spec.ts

# Cart/checkout tests only
npx playwright test cart.spec.ts
```

### Run tests in headed mode (browser visible)
```bash
npx playwright test --headed
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Generate test report
```bash
npx playwright show-report
```

## 📁 Project Structure

```
pavolsviantek-moxymind/
├── pages/
│   ├── BasePage.ts              # Common page functionality
│   ├── CartPage.ts              # Cart operations
│   ├── CheckoutOverviewPage.ts  # Order review
│   ├── CheckoutPage.ts          # Checkout form
│   ├── Constants.ts             # Selectors and test data
│   ├── InventoryPage.ts         # Product catalog
│   ├── LoginPage.ts             # Authentication
│   ├── CartItems.ts             # Cart item test data
│   ├── CheckoutUser.ts          # User test data
│   ├── ItemData.ts              # Product test data
│   └── models/                  # TypeScript interfaces
│       ├── CartItemModel.ts
│       ├── CheckoutOverviewModel.ts
│       ├── CheckoutUserModel.ts
│       └── ItemCardModel.ts
├── tests/
│   ├── cart.spec.ts             # Checkout flow tests
│   ├── inventory.spec.ts        # Product management tests
│   └── login.spec.ts            # Authentication tests
├── playwright.config.ts         # Test configuration
├── secrets.env                  # Environment variables
└── package.json                # Dependencies and scripts
```

## 🔧 Configuration

### Playwright Configuration (`playwright.config.ts`)

- **Base URL**: `https://www.saucedemo.com`
- **Test Directory**: `./tests`
- **Browser Mode**: Headless by default
- **Reporter**: List format
- **Environment**: Loads variables from `secrets.env`

### Environment Variables

The following environment variables are required in `secrets.env`:

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `STANDARD_USER` | Valid username for login | `standard_user` |
| `LOCKED_OUT_USER` | Locked user account | `locked_out_user` |
| `STANDARD_PASSWORD` | Valid password | `secret_sauce` |
| `INCORRECT_PASSWORD` | Invalid password for negative tests | `wrong_password` |

## 📋 Test Data Management

The project uses structured test data management:

- **ItemCards** (`ItemData.ts`): Product information for testing
- **CartItems** (`CartItems.ts`): Expected cart item data
- **CheckoutUsers** (`CheckoutUser.ts`): User information for checkout
- **Constants**: Selectors, URLs, error messages, and configuration values

## 🎯 Key Test Scenarios

### Login Flow
- ✅ Successful login with valid credentials
- ✅ Error handling for invalid credentials  
- ✅ Locked user account validation
- ✅ Logout functionality

### Shopping Experience
- ✅ Browse product inventory
- ✅ View product details
- ✅ Add items to cart
- ✅ Remove items from cart
- ✅ Cart badge count updates
- ✅ Product sorting (name/price, asc/desc)

### Checkout Process
- ✅ Navigate to cart
- ✅ Review cart contents
- ✅ Proceed to checkout
- ✅ Fill shipping information
- ✅ Review order summary
- ✅ Cancel order (at various stages)
- ✅ Complete purchase

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing Page Object Model structure
- Add TypeScript interfaces for new data models
- Include comprehensive test documentation
- Ensure all tests pass before submitting PRs
- Follow ESLint and Prettier configurations

## 📊 Reporting

Test results are displayed in the console with detailed information about:
- Passed/failed tests
- Execution time
- Error details and stack traces
- Screenshots on failures (when configured)

## 🔍 Debugging

For debugging failed tests:

1. **Run in headed mode**: `npx playwright test --headed`
2. **Use debug mode**: `npx playwright test --debug`
3. **Check test artifacts**: Screenshots and videos (if configured)
4. **Review console logs**: Browser console output during test execution

## 📞 Support

If you encounter issues:

1. Check the test output for specific error messages
2. Verify environment variables are correctly set
3. Ensure all dependencies are installed
4. Check if the SauceDemo website is accessible

## 📄 License

This project is for educational and testing purposes.
