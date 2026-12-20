const midnightDataScientist = `declare fullName="DR. ROHAN KULKARNI"
declare title="Senior Data Scientist & Applied ML Engineer"
declare email="rohan.k@mlresearch.io"
declare phone="+1 (650) 555-0136"
declare location="Mountain View, CA"
declare github="github.com/rohankulkarni"
declare scholar="Google Scholar"

start
init page
set padding "0"
set bleed "18"
set backgroundColor "#ffffff"
end

start
init global
set fontFamily "Arial, Helvetica, sans-serif"
set size "12.5"
set color "#1e293b"
set lineHeight "1.44"
end

start
init mainHead
set size "13.5"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.5"
set color "#1e1b4b"
set spaceFromTop "16"
set spaceFromBottom "4"
end

start
init sideHead
set size "12.5"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.4"
set color "#a5b4fc"
set spaceFromTop "16"
set spaceFromBottom "6"
end

start
init bullet
set size "12.5"
set lineHeight "1.42"
set hangingIndent "12"
set spaceFromLeft "10"
set spaceFromBottom "4"
end

start
write "$fullName"
set column "main"
set columnWidth "65%"
set columnGap "0"
set columnBackgroundColor "#ffffff"
set columnPaddingTop "28"
set columnPaddingBottom "26"
set columnPaddingLeft "28"
set columnPaddingRight "24"
set size "26"
set fontWeight "700"
set color "#1e1b4b"
set letterSpacing "0.8"
set spaceFromBottom "4"
end

start
write "$title"
set column "main"
set columnWidth "65%"
set size "13"
set fontWeight "700"
set color "#4338ca"
set spaceFromBottom "12"
end

start
write "Production ML engineer and former research scientist specializing in recommendation systems, causal inference, and low-latency LLM evaluation pipelines serving tens of millions of users."
set column "main"
set columnWidth "65%"
set color "#334155"
set spaceFromBottom "6"
end

start
write "Experience"
design mainHead
set column "main"
set columnWidth "65%"
end

start
draw "line"
set column "main"
set columnWidth "65%"
set color "#4338ca"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "8"
end

start
strong "Senior Data Scientist — SignalStream AI"
set column "main"
set columnWidth "65%"
set size "13"
set color "#0f172a"
end

start
muted "2022 - Present · Mountain View, CA"
set column "main"
set columnWidth "65%"
set color "#64748b"
set spaceFromBottom "5"
end

start
add "dot"
write "Led ranking and retrieval model upgrades using two-tower embeddings and LightGBM re-rankers, lifting session conversion by 11.4%."
design bullet
set column "main"
set columnWidth "65%"
end

start
add "dot"
write "Built an automated offline evaluation harness for LLM summarization agents with regression scoring and hallucination flags."
design bullet
set column "main"
set columnWidth "65%"
end

start
add "dot"
write "Cut online feature-store inference latency from 95ms to 24ms via quantization and Redis batching."
design bullet
set column "main"
set columnWidth "65%"
set spaceFromBottom "12"
end

start
strong "Applied ML Scientist — FinTrust Analytics"
set column "main"
set columnWidth "65%"
set size "13"
set color "#0f172a"
end

start
muted "2019 - 2022 · Palo Alto, CA"
set column "main"
set columnWidth "65%"
set color "#64748b"
set spaceFromBottom "5"
end

start
add "dot"
write "Developed real-time fraud detection ensembles processing 12M daily card transactions, lowering false positives by 31%."
design bullet
set column "main"
set columnWidth "65%"
end

start
add "dot"
write "Designed geo-holdout causal experiments quantifying promotional ROI across 8 North American retail markets."
design bullet
set column "main"
set columnWidth "65%"
end

start
add "dot"
write "Mentored 4 junior scientists on feature reproducibility, experiment tracking with MLflow, and statistical rigor."
design bullet
set column "main"
set columnWidth "65%"
end

start
write "Research & ML Projects"
design mainHead
set column "main"
set columnWidth "65%"
end

start
draw "line"
set column "main"
set columnWidth "65%"
set color "#4338ca"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "8"
end

start
strong "EvalForge — Open-Source RAG Benchmark"
set column "main"
set columnWidth "65%"
set size "12"
set color "#0f172a"
end

start
write "Reproducible Python framework for scoring retrieval recall, citation faithfulness, and latency across vector stores (1.8k GitHub stars)."
set column "main"
set columnWidth "65%"
set spaceFromBottom "8"
end

start
strong "Demand Forecast Engine"
set column "main"
set columnWidth "65%"
set size "12"
set color "#0f172a"
end

start
write "Hierarchical probabilistic forecasting pipeline combining temporal fusion transformers with inventory safety-stock optimization."
set column "main"
set columnWidth "65%"
end

start
write "Selected Publications"
design mainHead
set column "main"
set columnWidth "65%"
end

start
draw "line"
set column "main"
set columnWidth "65%"
set color "#4338ca"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "8"
end

start
add "dot"
write "Kulkarni, R. et al. — Fast Calibrated Re-ranking for Long-Tail Recommendations, RecSys Workshop (2023)."
design bullet
set column "main"
set columnWidth "65%"
end

start
add "dot"
write "Kulkarni, R. — Variance Reduction in Sequential Online Experiments, Journal of Statistical Software (2020)."
design bullet
set column "main"
set columnWidth "65%"
end

start
write "Contact"
design sideHead
set column "sidebar"
set columnWidth "35%"
set columnBackgroundColor "#1e1b4b"
set columnPaddingTop "28"
set columnPaddingBottom "26"
set columnPaddingLeft "20"
set columnPaddingRight "20"
set spaceFromTop "0"
end

start
write "$email"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "4"
end

start
write "$phone"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "4"
end

start
write "$location"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "4"
end

start
write "$github"
set column "sidebar"
set columnWidth "35%"
set color "#c7d2fe"
set spaceFromBottom "4"
end

start
write "$scholar"
set column "sidebar"
set columnWidth "35%"
set color "#c7d2fe"
set spaceFromBottom "8"
end

start
write "Education"
design sideHead
set column "sidebar"
set columnWidth "35%"
end

start
strong "Ph.D. in Statistics & ML"
set column "sidebar"
set columnWidth "35%"
set color "#ffffff"
end

start
write "Carnegie Mellon University"
set column "sidebar"
set columnWidth "35%"
set color "#c7d2fe"
end

start
write "2015 - 2019"
set column "sidebar"
set columnWidth "35%"
set color "#a5b4fc"
set spaceFromBottom "10"
end

start
strong "B.Tech. in Mathematics"
set column "sidebar"
set columnWidth "35%"
set color "#ffffff"
end

start
write "IIT Bombay"
set column "sidebar"
set columnWidth "35%"
set color "#c7d2fe"
end

start
write "2011 - 2015"
set column "sidebar"
set columnWidth "35%"
set color "#a5b4fc"
set spaceFromBottom "8"
end

start
write "ML & Data Stack"
design sideHead
set column "sidebar"
set columnWidth "35%"
end

start
write "Python · PyTorch · JAX"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "Scikit-learn · LightGBM · XGBoost"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "SQL · Spark · dbt · Airflow"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "MLflow · Ray · Feast · Triton"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "Kubernetes · Docker · GCP · AWS"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "8"
end

start
write "Specialties"
design sideHead
set column "sidebar"
set columnWidth "35%"
end

start
write "Ranking & Recommendations"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "Causal Inference & A/B Testing"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "LLM Evaluation & RAG"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "Anomaly & Fraud Detection"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "8"
end

start
write "Languages"
design sideHead
set column "sidebar"
set columnWidth "35%"
end

start
write "English (Fluent)"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "Hindi (Native)"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
set spaceFromBottom "3"
end

start
write "Marathi (Native)"
set column "sidebar"
set columnWidth "35%"
set color "#e0e7ff"
end

start
write ""
set column "sidebar"
set columnWidth "35%"
set height "remaining"
end`;

export default midnightDataScientist;
