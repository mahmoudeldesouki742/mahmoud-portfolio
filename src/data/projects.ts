const repo = "https://github.com/mahmoudeldesouki742/Data-Analysis-Portfolio-";

export const projects = [
  {
    title: "Brazilian E-Commerce Data Analysis",
    problem: "Making sense of 100K+ orders spread across customers, products, payments and delivery tables.",
    approach: "Checked for missing values, duplicates and integrity issues, cleaned and aggregated the data, then built interactive Power BI dashboards.",
    tech: ["Python", "Pandas", "SQL", "Power BI"],
    url: "",
  },
  {
    title: "Favorita Grocery Sales Analysis",
    problem: "Understanding sales behavior across 54 stores and 4,100 catalog products.",
    approach: "Processed 125M+ sales records with Polars, ran data quality checks and EDA, then built a six-page Power BI report.",
    tech: ["Python", "Polars", "DuckDB", "Power BI"],
    url: `${repo}/tree/HEAD/favorita-grocery-sales-forecasting`,
  },
  {
    title: "Retail Store Sales Data Cleaning",
    problem: "Messy retail data with missing values, duplicates and inconsistent types.",
    approach: "Inspected and cleaned the dataset in a Python notebook, then explored it through interactive Power BI reports.",
    tech: ["Python", "Pandas", "Power BI"],
    url: `${repo}/tree/HEAD/Retail%20Store%20Sales%20Dirty%20for%20Data%20Cleaning`,
  },
];
