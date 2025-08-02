import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { indicators, searchIndicators } from "@/lib/mock-data";

export default function Indicators() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredIndicators, setFilteredIndicators] = useState(indicators);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredIndicators(indicators);
    } else {
      setFilteredIndicators(searchIndicators(query));
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-light mb-4 tracking-wide">Indicators</h1>
          <p className="text-warm-white/60 text-lg font-light max-w-2xl">
            Unconventional signals that reveal market opportunities before they become mainstream knowledge.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-teal" size={20} />
            <Input
              type="text"
              placeholder="Search indicators..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-transparent border-teal/30 focus:border-teal pl-12 pr-4 py-4 text-lg placeholder:text-warm-white/40"
            />
          </div>
        </motion.div>

        {/* Indicators List */}
        <div className="space-y-4">
          {filteredIndicators.length > 0 ? (
            filteredIndicators.map((indicator, index) => (
              <motion.div
                key={indicator.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={`/indicators/${indicator.id}`}>
                  <div className="group cursor-pointer glass hover:bg-dark-blue/50 hover:border-teal/30 rounded-lg p-6 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-light mb-2 group-hover:text-teal transition-colors duration-300">
                          {indicator.name}
                        </h3>
                        <p className="text-warm-white/60 text-sm font-light">
                          {indicator.description}
                        </p>
                        <div className="mt-2">
                          <span className="inline-block px-2 py-1 text-xs bg-teal/20 text-teal rounded">
                            {indicator.category}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className="text-teal opacity-60 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 ml-6"
                        size={20}
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-warm-white/40 text-lg">
                No indicators found matching your search
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
