import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Zap, Cpu, ShieldCheck, Wrench } from 'lucide-react';

export default function CompanyProfile() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative px-6 py-24 lg:px-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full mb-6">
              <Zap size={18} />
              <span>Electrical Contractor & Automation</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              NR ELECTRIC
              <span className="block text-yellow-400">& AUTOMATION</span>
            </h1>

            <p className="mt-8 text-lg text-gray-300 leading-relaxed max-w-2xl">
              Professional electrical installation, industrial automation,
              panel systems, PLC programming, and maintenance services for
              residential, commercial, and industrial sectors.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="https://wa.me/6288217351317"
                className="bg-yellow-400 hover:bg-yellow-300 transition text-black px-8 py-4 rounded-2xl font-bold shadow-2xl"
              >
                Contact WhatsApp
              </a>

              <button className="border border-gray-700 hover:border-yellow-400 hover:text-yellow-400 transition px-8 py-4 rounded-2xl font-semibold">
                View Projects
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-yellow-500 blur-3xl opacity-20 rounded-full"></div>

            <div className="relative bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-black rounded-2xl p-6 border border-gray-800">
                  <Cpu className="text-yellow-400 mb-4" size={36} />
                  <h3 className="text-xl font-bold">PLC System</h3>
                  <p className="text-gray-400 mt-2 text-sm">
                    Industrial automation & machine control.
                  </p>
                </div>

                <div className="bg-black rounded-2xl p-6 border border-gray-800">
                  <ShieldCheck className="text-yellow-400 mb-4" size={36} />
                  <h3 className="text-xl font-bold">Safety</h3>
                  <p className="text-gray-400 mt-2 text-sm">
                    Reliable and safe electrical installation.
                  </p>
                </div>

                <div className="bg-black rounded-2xl p-6 border border-gray-800">
                  <Zap className="text-yellow-400 mb-4" size={36} />
                  <h3 className="text-xl font-bold">Panel System</h3>
                  <p className="text-gray-400 mt-2 text-sm">
                    ATS AMF, MCC, and control panel services.
                  </p>
                </div>

                <div className="bg-black rounded-2xl p-6 border border-gray-800">
                  <Wrench className="text-yellow-400 mb-4" size={36} />
                  <h3 className="text-xl font-bold">Maintenance</h3>
                  <p className="text-gray-400 mt-2 text-sm">
                    Troubleshooting and preventive maintenance.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-20 lg:px-16 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black">
              Our Professional Services
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Complete electrical and industrial automation solutions for your
              business and projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Electrical Installation',
                desc: 'Residential, commercial, and industrial electrical systems.',
              },
              {
                title: 'Automation System',
                desc: 'PLC programming, sensors, and industrial automation.',
              },
              {
                title: 'Panel Manufacturing',
                desc: 'Custom control panels and power distribution systems.',
              },
              {
                title: 'Maintenance Service',
                desc: 'Preventive maintenance and troubleshooting support.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="bg-gray-900 border border-gray-800 hover:border-yellow-400 transition rounded-3xl p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-yellow-400/10 flex items-center justify-center mb-6">
                  <Zap className="text-yellow-400" />
                </div>

                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 py-20 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-14">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black">
                Recent Projects
              </h2>
              <p className="text-gray-400 mt-4">
                Professional project documentation and installation portfolio.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-yellow-400 transition"
              >
                <div className="h-56 bg-gradient-to-br from-yellow-400/20 to-gray-800"></div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">
                    Industrial Electrical Project
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    PLC installation, panel wiring, inverter setup, and machine
                    troubleshooting project.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 py-20 lg:px-16 bg-black/50 border-t border-gray-800">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-black">
            Let’s Work Together
          </h2>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            Ready to support your electrical installation, automation, and
            industrial maintenance needs.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-14 text-left">
            <div className="bg-gray-900 rounded-3xl border border-gray-800 p-6">
              <Phone className="text-yellow-400 mb-4" size={34} />
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-400">088217351317</p>
            </div>

            <div className="bg-gray-900 rounded-3xl border border-gray-800 p-6">
              <Mail className="text-yellow-400 mb-4" size={34} />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400">nrelectric@gmail.com</p>
            </div>

            <div className="bg-gray-900 rounded-3xl border border-gray-800 p-6">
              <MapPin className="text-yellow-400 mb-4" size={34} />
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-400">
                Pujon Kidul, Kabupaten Malang, Jawa Timur
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

