
import Head from 'next/head'
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <>
      <Head>
  <title>Trang chủ - SUNFIL</title>
  <meta name="description" content="Chào mừng đến với FocoSoft - Trang chủ chính thức." />
</Head>

       <div className="p-8">
        <h1 className="text-3xl font-bold ">Xin chào bạn đến với mô phỏng điều hướng!!!</h1>
        <button className="bg-green-500 text-black px-4 py-2 rounded">
      Nút thường
    </button>
        <p className="mt-2 text-gray-500 ">Chào mừng đến với Trang chủ.</p>
<div className=" bg-amber-300 bg-brand text-white p-4 text-xl rounded-xl">
  Nếu bạn thấy khối màu đỏ này, Tailwind đã hoạt động 🎉
</div>
<div className="bg-blue-500 text-white p-4 rounded-lg">
  ✅ Tailwind đã hoạt động nếu bạn thấy màu xanh này.
</div>
        <Button variant="secondary" className="mt-4 hover:bg-green-600 text-white">
          Nhấn để bắt đầu điều hướng qua trang Category
        </Button>
      </div>
      <Button className="bg-red-500 text-black px-4 py-2 rounded-md">
  Nhấn vào tôi
</Button>

    <button className="bg-primary-600 text-blue-600 rounded-xl px-4 py-2 font-heading">
  Click me
</button>

    </>
  )
}
