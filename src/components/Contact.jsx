import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Contact = () => {
    const form = useRef();

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus("");

        emailjs
            .sendForm(
                "service_za79i9h",   // 🔥 replace
                "template_3g76ep1",  // 🔥 replace
                form.current,
                "TAp9ld3NZHI3AMQNo"    // 🔥 replace
            )
            .then(() => {
                setLoading(false);
                setStatus("✅ Message sent successfully!");
                form.current.reset();
            })
            .catch((error) => {
                setLoading(false);
                console.error(error);
                setStatus("❌ Failed to send. Try again.");
            });
    };

    return (
        <section className="min-h-screen bg-black text-white px-6 py-20 flex items-center justify-center">
            <div className="grid md:grid-cols-2 gap-10 max-w-6xl w-full">

                {/* LEFT SIDE */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Let’s Work Together 🚀
                    </h2>

                    <p className="text-gray-400 mb-6">
                        I’m a <span className="text-blue-400">Front-End Developer</span>{" "}
                        passionate about building modern web apps and integrating{" "}
                        <span className="text-purple-400">AI solutions</span>.
                    </p>

                    <p className="text-gray-500 mb-8">
                        Have a project idea, internship opportunity, or collaboration?
                        Let’s connect and create something amazing.
                    </p>

                    {/* SOCIAL */}
                    <div className="flex gap-6 text-2xl">
                        <a
                            href="https://www.linkedin.com/in/pratiksha-kadam-a639872a3"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-blue-400 transition"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-gray-400 transition"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="mailto:kadampratiksha869@gmail.com"
                            className="hover:text-red-400 transition"
                        >
                            <FaEnvelope />
                        </a>
                    </div>
                </motion.div>

                {/* RIGHT SIDE FORM */}
                <motion.form
                    ref={form}
                    onSubmit={sendEmail}
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="relative bg-[#0f0f0f] p-8 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-lg"
                >

                    {/* GLOW */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-10 blur-2xl rounded-2xl"></div>

                    <div className="relative z-10">

                        {/* NAME */}
                        <div className="relative mb-6">
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full p-3 bg-transparent border-b border-gray-600 focus:border-blue-500 outline-none peer"
                            />
                            <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-blue-400 peer-valid:-top-4">
                                Your Name
                            </label>
                        </div>

                        {/* EMAIL */}
                        <div className="relative mb-6">
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full p-3 bg-transparent border-b border-gray-600 focus:border-purple-500 outline-none peer"
                            />
                            <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-purple-400 peer-valid:-top-4">
                                Your Email
                            </label>
                        </div>

                        {/* MESSAGE */}
                        <div className="relative mb-6">
                            <textarea
                                name="message"
                                rows="4"
                                required
                                className="w-full p-3 bg-transparent border-b border-gray-600 focus:border-pink-500 outline-none peer"
                            />
                            <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-pink-400 peer-valid:-top-4">
                                Your Message
                            </label>
                        </div>

                        {/* BUTTON */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 mt-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition duration-300 shadow-lg disabled:opacity-50"
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>

                        {/* STATUS */}
                        {status && (
                            <p className="text-center mt-4 text-sm text-green-400">
                                {status}
                            </p>
                        )}
                    </div>
                </motion.form>
            </div>
        </section>
    );
};

export default Contact;