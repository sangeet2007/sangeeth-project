import { Code2, Database, Layout, Palette, Server, Zap } from 'lucide-react';

export default function About() {
  const skills = [
    { icon: Code2, name: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
    { icon: Server, name: 'Backend', items: ['Node.js', 'Python', 'API Design'] },
    { icon: Database, name: 'Database', items: ['PostgreSQL', 'Supabase', 'MongoDB'] },
    { icon: Layout, name: 'Tools', items: ['Git', 'Vite', 'Docker'] },
    { icon: Palette, name: 'Design', items: ['Figma', 'UI/UX', 'Responsive'] },
    { icon: Zap, name: 'Other', items: ['REST APIs', 'Testing', 'CI/CD'] },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-slate-100 rounded-2xl flex items-center justify-center shadow-xl">
              <div className="w-64 h-64 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white text-8xl font-bold shadow-2xl">
                AM
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">
              Hello! I'm a passionate full-stack developer with over 5 years of experience
              building modern web applications. I love turning complex problems into simple,
              beautiful, and intuitive solutions.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              My journey in web development started with a curiosity about how things work
              on the internet. Today, I specialize in creating responsive, accessible, and
              performant applications that users love.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing
              to open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Skills & Technologies
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-blue-600 transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-600 transition-colors">
                    <skill.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-900">{skill.name}</h4>
                </div>
                <ul className="space-y-2">
                  {skill.items.map((item) => (
                    <li key={item} className="text-slate-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
