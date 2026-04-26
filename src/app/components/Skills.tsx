import { motion } from "motion/react";
import { Code, Database } from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    title: "Data Engineering",
    skills: ["Python", "Azure Cloud", "Databricks", "Apache Spark"]
  },
  {
    icon: Database,
    title: "Database & Tools",
    skills: ["MongoDB", "PostgreSQL", "Redis", "Docker", "Git"]
  }
];

export function Skills() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-white to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills & Technologies</h2>
          <p className="text-center text-gray-700 mb-12 max-w-2xl mx-auto text-lg">
            A diverse toolkit for data engineering and analytics
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 border border-purple-100"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center mb-4">
                <category.icon className="text-purple-600" size={28} />
              </div>
              <h3 className="text-xl mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li key={i} className="text-gray-700 flex items-center gap-2">
                    <span className="w-2 h-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
