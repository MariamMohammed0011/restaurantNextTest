"use client"


export default function Error({ message, children }) {
  return (
    <div className="w-full max-w-md mx-auto p-6 bg-red-100 border border-red-400 rounded-lg text-red-700 text-center my-6">
      <h2 className="text-2xl font-bold mb-2">حدث خطأ 😢</h2>
      <p className="mb-4">{message || "حدث خطأ غير معروف"}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}