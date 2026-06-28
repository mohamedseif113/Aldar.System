import { useTranslations } from "next-intl"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full py-4 px-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/40 text-center text-xs text-slate-400 dark:text-slate-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          &copy; {currentYear} AldarERP. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300">Terms of Service</a>
          <span>V6.4</span>
        </div>
      </div>
    </footer>
  )
}
