import { SiCplusplus, SiGit, SiGithub, SiJupyter, SiMysql, SiNumpy, SiPandas, SiPolars, SiPython } from "react-icons/si";
import * as L from "lucide-react";

// brand logos where they exist, otherwise an icon that describes the skill
export const skillIcons: Record<string, React.ElementType> = {
  "Python": SiPython, "C++": SiCplusplus, "Pandas": SiPandas, "NumPy": SiNumpy, "Polars": SiPolars,
  "MySQL": SiMysql, "Jupyter": SiJupyter, "Git": SiGit, "GitHub": SiGithub,
  "SQL": L.Database, "Excel": L.Sheet, "Power BI": L.ChartColumn, "DAX": L.Sigma, "Seaborn": L.ChartSpline,
  "Data structures": L.Binary, "Algorithms": L.Workflow,
  "Exploratory data analysis": L.ScanSearch, "Statistical analysis": L.ChartScatter,
  "Data transformation and aggregation": L.Combine, "Trend analysis": L.TrendingUp,
  "Data cleaning": L.Eraser, "Profiling": L.Gauge, "Validation": L.BadgeCheck,
  "Duplicate detection": L.CopyCheck, "Anomaly detection": L.TriangleAlert, "Quality control": L.ShieldCheck,
  "Product catalog management": L.Package, "Product taxonomy": L.Network, "Category mapping": L.Map,
  "Attribute tagging": L.Tags, "Product matching": L.Link2,
  "AI output assessment": L.Bot, "Product description evaluation": L.FileText,
  "Recommendation evaluation": L.ThumbsUp, "Accuracy and relevance": L.Target, "Structured feedback": L.MessageSquare,
};