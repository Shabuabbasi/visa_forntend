import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Globe, Shield, Sparkles, CheckCircle2, Video, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: <Briefcase size={28} />,
      title: t("businessFormation"),
      desc: t("businessFormationDesc", "Start your company hassle-free with our expert guidance."),
    },
    {
      icon: <Globe size={28} />,
      title: t("visaServices"),
      desc: t("visaServicesDesc", "Fast and reliable visa processing tailored to your needs."),
    },
    {
      icon: <Shield size={28} />,
      title: t("proServices"),
      desc: t("proServicesDesc", "Stay connected with us via PRO Services effortlessly."),
    },
  ];

  const benefits = [
    "End-to-end visa and business assistance",
    "Dedicated consultants with real-time support",
    "Transparent process tracking and updates",
  ];

  const featureHighlights = [
    {
      title: "Live Video Consultations",
      description: "Book secure video consultations with visa and business experts in real time.",
      icon: <Video size={24} />,
      actionLabel: "Start a Video Call",
      actionTo: "/vedio",
      accent: "from-blue-600 to-cyan-500",
    },
    {
      title: "AI Visa Assistant",
      description: "Get instant answers, document guidance, and next-step support from our chatbot.",
      icon: <MessageCircle size={24} />,
      actionLabel: "Chat with Assistant",
      actionTo: "/chat",
      accent: "from-violet-600 to-fuchsia-500",
    },
  ];

  return (
    <div className="overflow-hidden">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-blue-900 to-sky-700 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.2),_transparent_32%)]"></div>
        <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium backdrop-blur">
              <Sparkles size={16} />
              Trusted advisory for modern businesses and travelers
            </div>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {t("welcomeTitle")} <span className="text-amber-300">{t("getStarted")}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-200 sm:text-xl">
              {t("welcomeMessage")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
                {t("getStarted")}
                <ArrowRight size={18} />
              </Link>
              <Link to="/Visa" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20">
                {t("learnMore", "Learn More")}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-6 sm:p-8"
          >
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Why clients choose us</p>
              <div className="mt-4 space-y-3">
                {benefits.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl bg-white/10 p-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    <span className="text-sm text-blue-50">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <div className="section-shell">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Featured Experiences</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Fast, human support with smart digital tools
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {featureHighlights.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${feature.accent} p-6 text-white`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                    {feature.icon}
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-blue-50">{feature.description}</p>
                </div>
                <div className="p-6">
                  <Link to={feature.actionTo} className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">
                    {feature.actionLabel}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <div className="section-shell rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Interactive Experience</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                See how our video consultation and AI assistant work together.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                A quick animated preview that highlights secure video calls, instant guidance, and a smoother client experience.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/vedio" className="rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">
                  Start Video Call
                </Link>
                <Link to="/chat" className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
                  Open Assistant
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="absolute inset-0 -translate-y-3 rounded-[2rem] bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-3xl"></div>
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-2xl">
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
                >
                  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-slate-800 shadow">
                  Live Support
                </div>
                <div className="absolute bottom-4 left-4 rounded-2xl border border-white/20 bg-slate-900/70 px-4 py-3 text-sm text-white backdrop-blur">
                  <p className="font-semibold">Video + Chat in one place</p>
                  <p className="mt-1 text-slate-300">Fast answers and real-time guidance</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="section-shell text-center">
          <div className="mx-auto mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Our Services</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              {t("ourServices", "Complete support for your next move")}
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass-card p-7 text-left"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2rem] bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-12 text-center text-white shadow-2xl sm:px-10 lg:px-14">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold sm:text-4xl"
          >
            {t("ctaTitle")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-blue-50"
          >
            {t("ctaDesc")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
          >
            <Link to="/contact" className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
              {t("contactBtn")}
            </Link>
            <Link to="/vedio" className="rounded-full border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20">
              {t("vedioCall")}
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-shell rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Compliance Support</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                {t("vatTitle", "VAT & Corporate Tax Registration")}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                {t(
                  "vatDesc",
                  "Ensure your business complies with the latest UAE tax regulations. We offer seamless VAT and corporate tax registration services so you can focus on growing your business."
                )}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6">
              <div className="flex items-center gap-3 text-slate-800">
                <CheckCircle2 className="text-blue-600" size={22} />
                <span className="font-semibold">Fast, accurate filing assistance</span>
              </div>
              <div className="mt-4 flex items-center gap-3 text-slate-800">
                <CheckCircle2 className="text-blue-600" size={22} />
                <span className="font-semibold">Dedicated guidance from start to finish</span>
              </div>
              <div className="mt-4 flex items-center gap-3 text-slate-800">
                <CheckCircle2 className="text-blue-600" size={22} />
                <span className="font-semibold">Flexible consultation and follow up</span>
              </div>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">
                {t("getAssistance", "Get Assistance")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
