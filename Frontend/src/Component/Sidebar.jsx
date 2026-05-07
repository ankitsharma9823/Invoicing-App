import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FileText, LogOut, Menu, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: "/dashboard" },
    { name: 'User', icon: FileText, path: "/dashboard/users" },
    { name: 'Invoice', icon: FileText, path: "/dashboard/invoice" },
    { name: 'Product', icon: FileText, path: "/dashboard/products" },
    { name: 'Setting', icon: FileText, path: "/dashboard/setting" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/");
  }

  return (
    <>
      <div className="md:hidden flex items-center justify-between px-4 py-3 print:hidden">
        <button onClick={() => setOpen(true)}>
          <Menu size={22} />
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden print:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-zinc-50/80 shadow rounded-r-2xl backdrop-blur-md z-50
          transform transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:block
          print:hidden
        `}
      >
        <div className="flex justify-end py-2 px-5 md:hidden">
          <button onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="px-5">
          <h1 className="text-2xl font-[Montserrat] text-blue-900 font-extrabold tracking-wider py-6">InvoiceY</h1>
        </div>

        {/* Nav */}
        <div className=" space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition
                ${isActive
                  ? 'bg-blue-900 text-white shadow-lg'
                  : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900'}`
              }
            >
              <item.icon size={20} />
              <span className="text-base font-semibold font-[Roboto]">{item.name}</span>
            </NavLink>
          ))}
        </div>

        <div className="absolute bottom-4 left-0 w-full px-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-100/60 transition"
          >
            <LogOut size={20} />
            <span className="text-sm font-[Roboto] font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  )
}

export default Sidebar