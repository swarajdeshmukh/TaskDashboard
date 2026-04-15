import { useState } from "react";
import { Home, Users, Calendar, MessageSquare, CreditCard, Settings, MoreVertical, Menu, X } from "lucide-react";

const navItems = [
  { label: "Overview", icon: Home },
  { label: "Patients", icon: Users, active: true },
  { label: "Schedule", icon: Calendar },
  { label: "Message", icon: MessageSquare },
  { label: "Transactions", icon: CreditCard },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-card rounded-full px-4 md:px-6 py-2 flex items-center justify-between mx-3 md:mx-4 mt-3 md:mt-4 shadow-sm relative">
      <div className="flex items-center gap-2">
        <div className=" rounded-full flex items-center justify-center">
          <img
            src="/assets/logo.svg"
            alt="logo"
            className="w-100 h-10"
          />
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-colors ${
              item.active
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
            <img
              src="https://fedskillstest.ct.digital/1.png"
              alt="Doctor"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-foreground">
              Dr. Jose Simmons
            </p>
            <p className="text-xs text-muted-foreground">
              General Practitioner
            </p>
          </div>
        </div>
        <Settings className="w-4 h-4 text-foreground cursor-pointer" />
        <MoreVertical className="w-4 h-4 text-foreground cursor-pointer" />
      </div>

      <button
        className="lg:hidden text-foreground"
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card rounded-2xl shadow-lg p-4 z-50 lg:hidden">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                item.active
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
              onClick={() => setOpen(false)}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
