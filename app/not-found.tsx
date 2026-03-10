"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-xl mb-4">الصفحة التي تبحث عنها غير موجودة 😢</p>
      <Link href="/" className="px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600 transition">
        العودة للصفحة الرئيسية
      </Link>
    </div>
  )
}