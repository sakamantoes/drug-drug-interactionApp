import { motion, AnimatePresence } from "framer-motion";

function History({ records, fetchHistory }) {
  const deleteRecord = async (id) => {
    try {
      await fetch(`http://localhost:8000/api/history/${id}`, { 
        method: "DELETE" 
      });
      fetchHistory();
    } catch (error) {
      console.error("Error deleting record:", error);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    },
    exit: {
      opacity: 0,
      x: 100,
      transition: {
        duration: 0.3
      }
    }
  };

  if (records.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="text-6xl mb-4 opacity-50">📝</div>
        <p className="text-gray-500 font-medium">No analysis history</p>
        <p className="text-sm text-gray-400 mt-1">
          Your interaction analyses will appear here
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 max-h-[600px] overflow-y-auto pr-2"
    >
      <AnimatePresence mode="popLayout">
        {records.slice().reverse().map((record) => (
          <motion.div
            key={record.id}
            variants={itemVariants}
            layout
            exit="exit"
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-2xl border-l-4 backdrop-blur-sm ${
              record.result?.includes("High Risk") 
                ? "bg-red-50/80 border-red-400" 
                : record.result?.includes("Low Risk")
                ? "bg-green-50/80 border-green-400"
                : "bg-blue-50/80 border-blue-400"
            }`}
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center mb-2">
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    record.result?.includes("High Risk") 
                      ? "bg-red-400" 
                      : record.result?.includes("Low Risk")
                      ? "bg-green-400"
                      : "bg-blue-400"
                  }`} />
                  <span className="font-semibold text-gray-800 text-sm truncate">
                    {record.result}
                  </span>
                </div>
                
                <div className="text-xs text-gray-500 mb-3">
                  {new Date(record.timestamp).toLocaleString()}
                </div>
                
                <div className="grid grid-cols-2 gap-1 text-xs">
                  {Object.entries(record).map(([key, value]) => 
                    !['id', 'result', 'timestamp'].includes(key) && (
                      <div key={key} className="truncate">
                        <span className="font-medium text-gray-600">
                          {key.replace(/_/g, ' ')}:
                        </span>
                        <span className="text-gray-800 ml-1">{value}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => deleteRecord(record.id)}
                className="flex-shrink-0 w-8 h-8 bg-white/50 rounded-lg flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-colors duration-200 text-gray-400"
              >
                <span className="text-sm">×</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export default History;