# Expense Tracker App

A beautiful and functional expense tracking app built with React Native and Expo. Track your income and expenses with ease, categorize transactions, and get insights into your spending habits.

## Features

### Core Features
- ✅ **Add/Edit/Delete Transactions** - Full CRUD operations for expenses and income
- ✅ **Categorize Transactions** - 8 predefined categories with emoji icons
- ✅ **Search & Filter** - Find transactions quickly with search functionality
- ✅ **Financial Overview** - Real-time stats showing balance, income, and expenses
- ✅ **Beautiful UI** - Modern design with smooth animations and intuitive UX
- ✅ **Local Storage** - Data persists between app sessions using AsyncStorage
- ✅ **TypeScript** - Fully typed for better development experience
- ✅ **Responsive Design** - Works on both iOS and Android

### Advanced Modules
- 🔐 **Authentication Module** - User sign-up, login, and account management
- 💰 **Budgeting Module** - Category-based budgets with spending alerts and warnings
- 🎯 **Financial Goals Module** - Personal and group savings targets with progress tracking
- 🔔 **Bill Reminders Module** - Automated bill payment reminders and notifications
- 🤖 **AI Insights Module** - Spending pattern analysis and personalized financial advice

## Screenshots

The app features a clean, modern interface with:
- Dashboard with financial overview
- Transaction list with search
- Add/Edit modal with category selection
- Beautiful cards and animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expense-tracker-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
expense-tracker-app/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Home screen
├── components/            # Reusable components
│   ├── AddExpenseModal.tsx
│   ├── ExpenseCard.tsx
│   └── StatsCard.tsx
├── constants/             # App constants
│   └── theme.ts          # Theme configuration
├── hooks/                # Custom hooks
│   ├── useExpenses.ts    # Expense management hook
│   ├── useAuth.ts        # Authentication hook
│   ├── useBudget.ts      # Budget management hook
│   ├── useGoals.ts       # Financial goals hook
│   ├── useReminders.ts   # Bill reminders hook
│   └── useInsights.ts    # AI insights hook
├── types/                # TypeScript types
│   ├── index.ts         # Main type definitions
│   ├── auth.ts          # Authentication types
│   ├── budget.ts        # Budget types
│   ├── goals.ts         # Financial goals types
│   ├── reminders.ts     # Bill reminders types
│   └── insights.ts      # AI insights types
├── utils/                # Utility functions
│   └── styling.ts       # Styling utilities
└── package.json
```

## Key Components

### Core Hooks

#### `useExpenses` Hook
Manages all expense-related operations:
- Add, update, delete expenses
- Local storage persistence
- Filtering and search
- Statistics calculation

#### `useAuth` Hook
Handles user authentication:
- Login and registration
- User session management
- Password reset functionality
- Secure local storage

#### `useBudget` Hook
Manages category-based budgeting:
- Create and track budgets by category
- Automatic spending alerts and warnings
- Budget utilization tracking
- Real-time budget statistics

#### `useGoals` Hook
Manages financial goals:
- Personal and group savings targets
- Progress tracking and contributions
- Goal categorization and deadlines
- Goal completion statistics

#### `useReminders` Hook
Handles bill reminders and notifications:
- Automated bill payment reminders
- Customizable reminder schedules
- Notification management
- Overdue tracking

#### `useInsights` Hook
Provides AI-powered financial insights:
- Spending pattern analysis
- User profile classification (saver/spender)
- Personalized financial advice
- Risk assessment and warnings

### UI Components

#### `AddExpenseModal`
Beautiful modal for adding/editing transactions with:
- Type selection (Income/Expense)
- Category picker with icons
- Form validation
- Smooth animations

#### `ExpenseCard`
Reusable card component displaying:
- Transaction details
- Category icon and color
- Amount with proper formatting
- Delete functionality

#### `StatsCard`
Financial overview showing:
- Current balance
- Total income
- Total expenses
- Color-coded values

## Styling

The app uses a comprehensive theme system with:
- Consistent color palette
- Typography scale
- Spacing system
- Shadow definitions
- Border radius values

## Data Structure

```typescript
interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: Date;
  type: 'expense' | 'income';
  description?: string;
}
```

## Categories

The app includes 8 predefined categories:
- 🍕 Food
- 🚗 Transportation
- 🎬 Entertainment
- 🛍️ Shopping
- 💊 Health
- 📚 Education
- 📄 Bills
- 💰 Other

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Built with ❤️ using React Native and Expo
