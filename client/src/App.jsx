import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import History from "./components/History";

function Home() {
  const [form, setForm] = useState({
      DrugA_Potency: "0.9",
      DrugB_Potency: "0.8", 
      DrugA_Toxicity: "0.7",
      DrugB_Toxicity: "0.6",
      Combined_Enzyme_Effect: "0.8",
      Shared_Target: "1"
  });

   

  const [result, setResult] = useState("");
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await fetch("http://localhost:8000/api/check-interaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data.result);
      fetchHistory();
    } catch (error) {
      console.error("Error:", error);
      setResult("Error checking interaction");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/history");
      const data = await res.json();
      setRecords(data);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  useEffect(() => { 
    fetchHistory(); 
  }, []);

  const inputFields = [
    { 
      key: "DrugA_Potency", 
      label: "Drug A Potency", 
      min: 0, 
      max: 1, 
      step: 0.1,
      description: "Potency level of Drug A (0-1)"
    },
    { 
      key: "DrugB_Potency", 
      label: "Drug B Potency", 
      min: 0, 
      max: 1, 
      step: 0.1,
      description: "Potency level of Drug B (0-1)"
    },
    { 
      key: "DrugA_Toxicity", 
      label: "Drug A Toxicity", 
      min: 0, 
      max: 1, 
      step: 0.1,
      description: "Toxicity level of Drug A (0-1)"
    },
    { 
      key: "DrugB_Toxicity", 
      label: "Drug B Toxicity", 
      min: 0, 
      max: 1, 
      step: 0.1,
      description: "Toxicity level of Drug B (0-1)"
    },
    { 
      key: "Combined_Enzyme_Effect", 
      label: "Combined Enzyme Effect", 
      min: 0, 
      max: 1, 
      step: 0.1,
      description: "Combined enzyme inhibition effect (0-1)"
    },
    { 
      key: "Shared_Target", 
      label: "Shared Target", 
      min: 0, 
      max: 1, 
      step: 1,
      description: "Whether drugs share target (0=No, 1=Yes)"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-center mb-12"
        >
          <motion.h1 
            className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Drug Interaction Predictor
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Advanced machine learning platform for predicting drug interactions and assessing compatibility risks
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="xl:col-span-2"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
              <motion.div
                className="flex items-center mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-2xl">💊</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">Drug Properties Analysis</h2>
                  <p className="text-gray-600">Enter drug parameters for interaction assessment</p>
                </div>
              </motion.div>

              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {inputFields.map((field) => (
                    <motion.div
                      key={field.key}
                      variants={itemVariants}
                      className="group"
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {field.label}
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          value={form[field.key]}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                          className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:shadow-lg"
                          placeholder={`${field.min} - ${field.max}`}
                          required
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                          <span className="text-gray-400 text-sm">↕</span>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {field.description}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-3"
                      />
                      Analyzing Interaction...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <span className="mr-2">🔍</span>
                      Check Drug Interaction
                    </div>
                  )}
                </motion.button>
              </motion.form>

              {/* Result Section */}
              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    className={`mt-6 p-6 rounded-2xl border-l-4 ${
                      result.includes("High Risk") 
                        ? "bg-red-50 border-red-400" 
                        : result.includes("Low Risk")
                        ? "bg-green-50 border-green-400"
                        : "bg-blue-50 border-blue-400"
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full mr-3 ${
                        result.includes("High Risk") 
                          ? "bg-red-400 animate-pulse" 
                          : result.includes("Low Risk")
                          ? "bg-green-400"
                          : "bg-blue-400"
                      }`} />
                      <h3 className="text-lg font-semibold text-gray-800">Analysis Result</h3>
                    </div>
                    <motion.p 
                      className="mt-3 text-gray-700 font-medium"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {result}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* History Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="xl:col-span-1"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20 h-full">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-xl">📋</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Analysis History</h2>
                    <p className="text-gray-600">Previous interactions</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 180 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={fetchHistory}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors duration-200"
                >
                  <span className="text-lg">🔄</span>
                </motion.button>
              </div>
              
              <History records={records} fetchHistory={fetchHistory} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Home;