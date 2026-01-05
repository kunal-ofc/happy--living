import { useState } from "react";

const WhatsAppChat = () => {
  const [open, setOpen] = useState(false);

  const phoneNumber = "8266921050"; // apna WhatsApp number
  const message = "Hello, I have a question about your website";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-[#58a0c8] hover:bg-[#2397d5] text-white p-4 rounded-full shadow-lg z-50"
      >
        <svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0C5.371 0 0 5.373 0 12c0 2.123.555 4.21 1.61 6.057L0 24l6.102-1.593A11.94 11.94 0 0012 24c6.629 0 12-5.373 12-12S18.629 0 12 0zm6.156 17.813c-.258.727-1.277 1.334-2.098 1.492-.562.107-1.298.191-3.764-.81-3.156-1.308-5.183-4.506-5.34-4.713-.156-.207-1.282-1.707-1.282-3.258 0-1.55.809-2.316 1.098-2.634.289-.318.63-.397.84-.397.21 0 .42.002.602.01.195.008.456-.074.713.545.258.619.877 2.135.953 2.291.078.156.13.338.026.545-.104.207-.156.338-.312.52-.156.182-.328.406-.469.545-.156.156-.318.325-.137.637.182.312.809 1.332 1.737 2.154 1.193 1.058 2.199 1.387 2.512 1.543.312.156.494.13.676-.078.182-.207.78-.91.988-1.222.207-.312.416-.26.702-.156.286.104 1.82.859 2.134 1.016.312.156.52.234.598.363.078.13.078.754-.18 1.481z" />
        </svg>
      </button>

      {/* Chat Popup */}
      {open && (
        <div className="fixed bottom-24 border-1 right-6 w-80 bg-white rounded-xl shadow-2xl z-50">
          <div className="p-5">
            <h3 className="text-lg font-semibold">Hi there! 👋</h3>
            <p className="text-gray-600 mt-1">
              How can I help you?
            </p>

            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              <span>Chat with us</span>
              <span>→</span>
            </a>

            <p className="text-xs text-gray-400 text-center mt-3">
              Powered by Me
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppChat;
