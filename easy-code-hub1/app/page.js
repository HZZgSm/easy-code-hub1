import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-[#0c0f12] text-slate-300">
      
      {/* โซน HEADER */}
      <header className="sticky top-0 z-50 p-3">
        <div className="max-w-md mx-auto h-[54px] bg-[#161d24] border border-[#232e3b] border-b-[2px] border-b-[#0066fe] rounded-[16px] flex items-center px-3 shadow-lg">
          <motion.button animate={{ rotate: isMenuOpen ? 90 : 0 }} onClick={() => setIsMenuOpen(!isMenuOpen)} className="w-10 h-10 rounded-xl hover:bg-[#232e3b] text-white">^</motion.button>
          <div className="flex-1 text-center font-bold text-white">Code<span className="text-[#0066fe]">Hub</span></div>
        </div>
      </header>

      {/* โซน PANEL (เมนูและค้นหา) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-w-md mx-auto px-3 overflow-hidden">
            <div className="bg-[#161d24] border border-[#232e3b] rounded-[16px] p-4 mb-4">
              <input className="w-full bg-[#0c0f12] p-3 rounded-lg border border-[#232e3b] outline-none" placeholder="ค้นหาโค้ด..." />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* โซน CONTENT (แสดงรายการโค้ด) */}
      <main className="max-w-md mx-auto px-3">
        <div className="bg-[#161d24] border border-[#232e3b] rounded-[16px] p-5 mb-4">
          <h2 className="text-xl font-bold text-white mb-2">Anime Squadron Codes</h2>
          <p className="text-sm">รายละเอียดโค้ดและวิธีการใช้งาน...</p>
        </div>
      </main>

      {/* โซน FOOTER */}
      <footer className="max-w-md mx-auto p-5 text-center text-xs text-[#64748b]">
        <p>© 2026 Easy Code Hub. All Rights Reserved.</p>
      </footer>
    </div>
  );
  }
        
