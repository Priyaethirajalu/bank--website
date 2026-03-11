import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---

export type TransactionType = 'CREDIT' | 'DEBIT';
export type TransactionStatus = 'COMPLETED' | 'PENDING' | 'FAILED';

export interface Transaction {
    id: string;
    date: string; // Formatting can be done at view level
    description: string;
    amount: number;
    type: TransactionType;
    category: string;
    referenceId: string;
    balanceAfter: number;
    status: TransactionStatus;
}

export interface Beneficiary {
    id: string;
    name: string;
    accountNumber: string;
    ifsc: string;
    bankName: string;
    nickname: string;
}

export interface Card {
    id: string;
    type: 'CREDIT' | 'DEBIT';
    name: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    network: 'Visa' | 'Mastercard' | 'RuPay';
    limit: number;
    outstanding?: number;
    availableCredit?: number;
    status: 'ACTIVE' | 'BLOCKED' | 'REPLACED';
    settings?: {
        email: boolean;
        sms: boolean;
        spendingLimit: number;
    };
}

export interface FixedDeposit {
    id: string;
    principal: number;
    interestRate: number;
    maturityAmount: number;
    maturityDate: string;
    startDate: string;
    tenure: string;
    status: 'ACTIVE' | 'MATURED' | 'CLOSED';
}

interface BankingState {
    savingsBalance: number;
    currentBalance: number;
    creditOutstanding: number;
    transactions: Transaction[];
    beneficiaries: Beneficiary[];
    cards: Card[];
    fixedDeposits: FixedDeposit[];
    searchQuery: string;
}

interface BankingContextType extends BankingState {
    addTransaction: (
        accountType: 'savings' | 'current',
        amount: number,
        type: TransactionType,
        description: string,
        category: string,
        referenceId?: string
    ) => void;
    addBeneficiary: (ben: Omit<Beneficiary, 'id'>) => void;
    updateCardStatus: (cardId: string, status: 'ACTIVE' | 'BLOCKED' | 'REPLACED') => void;
    replaceCard: (cardId: string) => void;
    updateCardSettings: (cardId: string, settings: any) => void;
    payCreditCardBill: (cardId: string, amount: number) => void;
    openFD: (amount: number, tenureMonths: number, interestRate: number) => void;
    setSearchQuery: (query: string) => void;
}

// --- Initial Mock Data ---

const initialTransactions: Transaction[] = [
    {
        id: 'txn-1',
        date: new Date().toISOString(),
        description: 'Salary Credit - TechCorp',
        amount: 125000,
        type: 'CREDIT',
        category: 'Salary',
        referenceId: 'SAL/2023/10',
        balanceAfter: 265000,
        status: 'COMPLETED',
    },
    {
        id: 'txn-2',
        date: new Date(Date.now() - 86400000 * 2).toISOString(),
        description: 'Amazon Prime Subscription',
        amount: 1499,
        type: 'DEBIT',
        category: 'Shopping',
        referenceId: 'UPI/012345/AMZ',
        balanceAfter: 140000,
        status: 'COMPLETED',
    },
    {
        id: 'txn-3',
        date: new Date(Date.now() - 86400000 * 5).toISOString(),
        description: 'Electricity Bill - BESCOM',
        amount: 2350,
        type: 'DEBIT',
        category: 'Utilities',
        referenceId: 'BIL/987654/ELEC',
        balanceAfter: 141499,
        status: 'COMPLETED',
    },
];

const initialBeneficiaries: Beneficiary[] = [
    {
        id: 'ben-1',
        name: 'Rahul Sharma',
        accountNumber: '9876543210',
        ifsc: 'HDFC0001234',
        bankName: 'HDFC Bank',
        nickname: 'Rahul (Brother)',
    },
    {
        id: 'ben-2',
        name: 'Neha Gupta',
        accountNumber: '1122334455',
        ifsc: 'SBIN0004321',
        bankName: 'State Bank of India',
        nickname: 'Neha',
    },
];

const initialCards: Card[] = [
    {
        id: 'card-1',
        type: 'CREDIT',
        name: 'Millennia Credit Card',
        cardNumber: '4532 XXXX XXXX 9012',
        expiryDate: '12/28',
        cvv: '***',
        network: 'Visa',
        limit: 250000,
        outstanding: 45000,
        availableCredit: 205000,
        status: 'ACTIVE',
        settings: { email: true, sms: true, spendingLimit: 250000 }
    },
    {
        id: 'card-2',
        type: 'DEBIT',
        name: 'Platinum Debit Card',
        cardNumber: '5342 XXXX XXXX 5678',
        expiryDate: '08/30',
        cvv: '***',
        network: 'Mastercard',
        limit: 100000,
        status: 'ACTIVE',
        settings: { email: true, sms: false, spendingLimit: 50000 }
    }
];

const initialFDs: FixedDeposit[] = [
    {
        id: 'fd-1',
        principal: 50000,
        interestRate: 7.25,
        maturityAmount: 53625,
        maturityDate: new Date(Date.now() + 86400000 * 365).toISOString(),
        startDate: new Date().toISOString(),
        tenure: '1 Year',
        status: 'ACTIVE',
    },
];

// --- Context ---

const BankingContext = createContext<BankingContextType | undefined>(undefined);

export const BankingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Try to load from local storage
    const [savingsBalance, setSavingsBalance] = useState(() => {
        const saved = localStorage.getItem('savingsBalance');
        return saved ? parseFloat(saved) : 265000;
    });

    const [currentBalance, setCurrentBalance] = useState(() => {
        const saved = localStorage.getItem('currentBalance');
        return saved ? parseFloat(saved) : 54200;
    });

    const [creditOutstanding, setCreditOutstanding] = useState(() => {
        const saved = localStorage.getItem('creditOutstanding');
        return saved ? parseFloat(saved) : 45600;
    });

    const [transactions, setTransactions] = useState<Transaction[]>(() => {
        const saved = localStorage.getItem('transactions');
        return saved ? JSON.parse(saved) : initialTransactions;
    });

    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(() => {
        const saved = localStorage.getItem('beneficiaries');
        return saved ? JSON.parse(saved) : initialBeneficiaries;
    });

    const [cards, setCards] = useState<Card[]>(() => {
        const saved = localStorage.getItem('cards');
        return saved ? JSON.parse(saved) : initialCards;
    });

    const [fixedDeposits, setFixedDeposits] = useState<FixedDeposit[]>(() => {
        const saved = localStorage.getItem('fixedDeposits');
        return saved ? JSON.parse(saved) : initialFDs;
    });

    const [searchQuery, setSearchQuery] = useState('');

    // Persist to local storage
    useEffect(() => {
        localStorage.setItem('savingsBalance', savingsBalance.toString());
        localStorage.setItem('currentBalance', currentBalance.toString());
        localStorage.setItem('creditOutstanding', creditOutstanding.toString());
        localStorage.setItem('transactions', JSON.stringify(transactions));
        localStorage.setItem('beneficiaries', JSON.stringify(beneficiaries));
        localStorage.setItem('cards', JSON.stringify(cards));
        localStorage.setItem('fixedDeposits', JSON.stringify(fixedDeposits));
    }, [savingsBalance, currentBalance, creditOutstanding, transactions, beneficiaries, cards, fixedDeposits]);


    // Actions
    const addTransaction = (
        accountType: 'savings' | 'current',
        amount: number,
        type: TransactionType,
        description: string,
        category: string,
        referenceId?: string
    ) => {
        let newBalance = accountType === 'savings' ? savingsBalance : currentBalance;

        if (type === 'CREDIT') {
            newBalance += amount;
        } else {
            newBalance -= amount;
        }

        if (accountType === 'savings') {
            setSavingsBalance(newBalance);
        } else {
            setCurrentBalance(newBalance);
        }

        const newTxn: Transaction = {
            id: `txn-${Date.now()}`,
            date: new Date().toISOString(),
            description,
            amount,
            type,
            category,
            referenceId: referenceId || `REF/${Math.floor(Math.random() * 1000000)}`,
            balanceAfter: newBalance,
            status: 'COMPLETED',
        };

        setTransactions(prev => [newTxn, ...prev]);
    };

    const addBeneficiary = (ben: Omit<Beneficiary, 'id'>) => {
        const newBen: Beneficiary = {
            ...ben,
            id: `ben-${Date.now()}`,
        };
        setBeneficiaries(prev => [...prev, newBen]);
    };

    const updateCardStatus = (cardId: string, status: 'ACTIVE' | 'BLOCKED' | 'REPLACED') => {
        setCards(prev => prev.map(c => c.id === cardId ? { ...c, status } : c));
    };

    const replaceCard = (cardId: string) => {
        setCards(prev => {
            const oldCard = prev.find(c => c.id === cardId);
            if (!oldCard) return prev;

            const newCard: Card = {
                ...oldCard,
                id: `card-${Date.now()}`,
                cardNumber: `${oldCard.cardNumber.slice(0, 4)} XXXX XXXX ${Math.floor(Math.random() * 9000 + 1000)}`,
                status: 'ACTIVE',
            };

            return [...prev.map(c => c.id === cardId ? { ...c, status: 'REPLACED' as const } : c), newCard];
        });
    };

    const updateCardSettings = (cardId: string, settings: any) => {
        setCards(prev => prev.map(c => c.id === cardId ? { ...c, settings: { ...c.settings, ...settings } } : c));
    };

    const payCreditCardBill = (cardId: string, amount: number) => {
        if (amount > savingsBalance) return;

        // Deduct from savings
        setSavingsBalance(prev => prev - amount);

        // Reduce outstanding on card
        setCards(prev => prev.map(c =>
            c.id === cardId && c.type === 'CREDIT'
                ? { ...c, outstanding: Math.max(0, (c.outstanding || 0) - amount) }
                : c
        ));

        // Add transaction
        const refId = `BILL${Math.floor(Math.random() * 9000000 + 1000000)}`;
        addTransaction(
            'savings',
            amount,
            'DEBIT',
            `Credit Card Bill Payment`,
            'Bill Payment',
            refId
        );
    };

    const openFD = (amount: number, tenureMonths: number, interestRate: number) => {
        // Deduct from savings when opening FD
        addTransaction('savings', amount, 'DEBIT', 'Fixed Deposit Created', 'Investment');

        const maturityDate = new Date();
        maturityDate.setMonth(maturityDate.getMonth() + tenureMonths);

        const newFd: FixedDeposit = {
            id: `fd-${Date.now()}`,
            principal: amount,
            interestRate: interestRate,
            maturityAmount: amount * (1 + (interestRate / 100 / 12) * tenureMonths), // Simple interest for approximation
            maturityDate: maturityDate.toISOString(),
            startDate: new Date().toISOString(),
            tenure: `${tenureMonths} Months`,
            status: 'ACTIVE',
        };
        setFixedDeposits(prev => [newFd, ...prev]);
    };

    return (
        <BankingContext.Provider
            value={{
                savingsBalance,
                currentBalance,
                creditOutstanding,
                transactions,
                beneficiaries,
                cards,
                fixedDeposits,
                searchQuery,
                addTransaction,
                addBeneficiary,
                updateCardStatus,
                replaceCard,
                updateCardSettings,
                payCreditCardBill,
                openFD,
                setSearchQuery,
            }}
        >
            {children}
        </BankingContext.Provider>
    );
};

export const useBanking = () => {
    const context = useContext(BankingContext);
    if (!context) {
        throw new Error('useBanking must be used within a BankingProvider');
    }
    return context;
};
