
import type { IconName } from './icons';

export enum TransactionStatus {
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED',
    PENDING = 'PENDING',
}

export const TransactionStatusLabels: Record<TransactionStatus, string> = {
    [TransactionStatus.SUCCESS]: 'Success',
    [TransactionStatus.FAILED]: 'Failed',
    [TransactionStatus.PENDING]: 'Pending',
};

export const TransactionStatusColors: Record<TransactionStatus, string> = {
    [TransactionStatus.SUCCESS]: 'text-green-600 bg-green-100',
    [TransactionStatus.FAILED]: 'text-red-600 bg-red-100',
    [TransactionStatus.PENDING]: 'text-yellow-600 bg-yellow-100',
};

export const DEFAULT_CURRENCY = 'INR';

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

export const AppText = {
    Layout: {
        Title: "Merchant Transaction Management",
        Description: "Simple merchant transaction management system",
        Nav: {
            Home: "Home",
            Merchants: "Merchants",
            NewMerchant: "New Merchant",
            NewTransaction: "New Transaction",
            ApiDocs: "API Docs",
        }
    },
    Merchants: {
        Title: "Merchants Directory",
        Subtitle: "Manage and view all your merchants in one place",
        AddNew: "Add New Merchant",
        TotalMerchants: "TOTAL MERCHANTS",
        CurrentPage: "CURRENT PAGE",
        Showing: "SHOWING",
        NoMerchants: "No merchants found",
        NoMerchantsSub: "Get started by adding your first merchant!",
        Table: {
            Name: "Name",
            Email: "Email",
            Transactions: "Transactions",
            TotalAmount: "Total Amount",
            Actions: "Actions",
        }
    },
    MerchantDetail: {
        NotFoundTitle: "Merchant Not Found",
        NotFoundDesc: "The merchant you're looking for doesn't exist or has been removed.",
        BackToMerchants: "Back to Merchants",
        TotalTransactions: "TOTAL TRANSACTIONS",
        TotalAmount: "TOTAL AMOUNT",
        SuccessRate: "SUCCESS RATE",
        FilterTitle: "Filter Transactions",
        TransactionsTitle: "Transactions",
        NoTransactions: "No transactions found",
        NoTransactionsSub: "Try adjusting your filters",
        NoTransactionsCreate: "Create your first transaction!",
        Table: {
            Amount: "Amount",
            Currency: "Currency",
            Status: "Status",
            CreatedAt: "Created At",
        }
    },
    MerchantNew: {
        Title: "Create New Merchant",
        Subtitle: "Add a new merchant to your system",
        NameLabel: "Merchant Name",
        NamePlaceholder: "e.g. Acme Corporation",
        NameHelp: "Enter the full legal name of the merchant (max 100 characters)",
        EmailLabel: "Email Address",
        EmailPlaceholder: "e.g. contact@acme.com",
        EmailHelp: "Primary contact email (must contain at least one letter before @)",
        Cancel: "Cancel",
        QuickTipTitle: "Quick Tip",
        QuickTipDesc: "After creating a merchant, you can immediately start adding transactions for them. Each merchant will have their own dedicated page showing all transaction history.",
        ErrorValidationFailed: "Validation failed",
        ErrorEmailExists: "Email already exists",
    },
    TransactionNew: {
        Title: "Create New Transaction",
        Subtitle: "Record a new transaction for a merchant",
        SelectMerchant: "Select Merchant",
        SelectMerchantHelp: "Select the merchant for this transaction",
        Amount: "Transaction Amount",
        AmountPlaceholder: "e.g. 1234.56",
        AmountHelp: "Enter the transaction amount (supports decimals)",
        Currency: "Currency",
        CurrencyPlaceholder: "e.g. USD, EUR, INR",
        CurrencyHelp: "Currency code (default: INR)",
        Status: "Transaction Status",
        StatusHelp: "Current status of the transaction",
        StatusOptions: {
            Success: "{label} - Transaction completed",
            Pending: "{label} - Awaiting confirmation",
            Failed: "{label} - Transaction failed",
        },
        Cancel: "Cancel",
        SuccessTitle: "SUCCESS",
        SuccessDesc: "Payment processed successfully",
        PendingTitle: "PENDING",
        PendingDesc: "Awaiting confirmation",
        FailedTitle: "FAILED",
        FailedDesc: "Payment could not be processed",
        QuickTipTitle: "Quick Tip",
        QuickTipDesc: "After creating a transaction, you'll be redirected to the merchant's detail page where you can view all their transactions and apply filters to analyze the data.",
        ErrorValidationFailed: "Validation failed",
        ErrorMerchantNotFound: "Merchant not found",
    },
    HomePage: {
        Title: "Welcome to Merchant TX",
        Subtitle: "Your all-in-one platform for managing merchants, tracking transactions, and growing your business with powerful insights.",
        ViewMerchants: "View Merchants",
        AddMerchant: "Add Merchant",
        Features: {
            ManageMerchants: {
                Title: "Manage Merchants",
                Desc: "View, add, and manage all your merchants in one centralized dashboard with real-time updates."
            },
            TrackTransactions: {
                Title: "Track Transactions",
                Desc: "Record and monitor all transactions with detailed insights and comprehensive reporting."
            },
            ApiDocs: {
                Title: "API Documentation",
                Desc: "Explore our comprehensive API documentation powered by Swagger for seamless integration."
            }
        },
        GettingStarted: {
            Title: "Getting Started",
            Desc: "Use the navigation above to manage merchants, create transactions, and explore our powerful API.",
            Desc2: "Everything you need to run your merchant transaction system efficiently.",
            Stats: {
                Unlimited: "Unlimited Merchants",
                RealTime: "Real-time Updates",
                Secure: "Secure & Reliable"
            }
        }
    },
    Error: {
        Title: "Something went wrong!",
        DefaultMessage: "An unexpected error occurred.",
        TryAgain: "Try again",
    },
    Components: {
        SubmitButton: {
            Creating: "Creating...",
            CreateMerchant: "Create Merchant",
        },
        ViewDetailsLink: {
            Text: "View Details",
        }
    },
    Common: {
        Page: "Page",
        Previous: "Previous",
        Next: "Next",
        ApplyFilters: "Apply Filters",
        Error: "Error:",
        ChooseMerchant: "Choose a merchant...",
        AllStatuses: "All Statuses"
    }
}

