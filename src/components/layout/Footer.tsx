import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background text-foreground border-t border-gray-200 py-10">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo + description */}
          <div>
            <h2 className="text-2xl font-heading text-brand mb-2">Sunfil</h2>
            <p className="text-sm text-gray-500">
              Nền tảng hỗ trợ quản lý và tăng trưởng doanh nghiệp hiện đại.
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Liên kết</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-brand">Trang chủ</Link></li>
              <li><Link href="/about" className="hover:text-brand">Về chúng tôi</Link></li>
              <li><Link href="/services" className="hover:text-brand">Dịch vụ</Link></li>
              <li><Link href="/contact" className="hover:text-brand">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Contact / Social */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Liên hệ</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Email: <a href="mailto:support@sunfil.vn" className="hover:text-brand">support@sunfil.vn</a></li>
              <li>Hotline: 0123 456 789</li>
              <li>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 text-center text-sm text-gray-500 border-t pt-6">
          © {new Date().getFullYear()} Sunfil. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
