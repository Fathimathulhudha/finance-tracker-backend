import Transaction from "../models/Transaction.js";

export const addTransaction = async (
  req,
  res
) => {
  try {
    const transaction =
      await Transaction.create(req.body);

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const getTransactions = async (
  req,
  res
) => {
  try {
    const transactions =
      await Transaction.find().sort({
        date: -1,
      });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const getSummary = async (
  req,
  res
) => {
  try {
    const transactions =
      await Transaction.find();

    const income = transactions
      .filter((t) => t.type === "income")
      .reduce(
        (sum, t) => sum + t.amount,
        0
      );

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce(
        (sum, t) => sum + t.amount,
        0
      );

    const balance =
      income - expense;

    const categoryTotals = {};

    transactions
      .filter(
        (t) => t.type === "expense"
      )
      .forEach((t) => {
        categoryTotals[t.category] =
          (categoryTotals[t.category] || 0) +
          t.amount;
      });

    let topCategory = "N/A";

    let highest = 0;

    Object.entries(categoryTotals).forEach(
      ([category, amount]) => {
        if (amount > highest) {
          highest = amount;
          topCategory = category;
        }
      }
    );

    res.json({
      income,
      expense,
      balance,
      topCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getChartData = async (
  req,
  res
) => {
  try {
    const transactions =
      await Transaction.find({
        type: "expense",
      });

    const categoryTotals = {};

    transactions.forEach((t) => {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) +
        t.amount;
    });

    const chartData =
      Object.entries(
        categoryTotals
      ).map(([name, value]) => ({
        name,
        value,
      }));

    res.json(chartData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getInsight = async (
  req,
  res
) => {
  try {
    const transactions =
      await Transaction.find();

    const income = transactions
      .filter((t) => t.type === "income")
      .reduce(
        (sum, t) => sum + t.amount,
        0
      );

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce(
        (sum, t) => sum + t.amount,
        0
      );

    let insight =
      "Keep tracking your finances.";

    if (
      income > 0 &&
      expense > income * 0.8
    ) {
      insight =
        "Your expenses are more than 80% of your income.";
    }

    if (
      income > 0 &&
      expense < income * 0.5
    ) {
      insight =
        "Great job! You are saving more than 50% of your income.";
    }

    res.json({
      insight,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};