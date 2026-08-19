"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  Banknote,
  Bell,
  BellOff,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  FileText,
  Gift,
  Home as HomeIcon,
  Landmark,
  MapPin,
  Pencil,
  Plus,
  Receipt,
  Search,
  Send,
  Smartphone,
  Sparkles,
  User,
} from "lucide-react";

type Screen = "splash" | "home" | "transfer" | "details" | "placeholder" | "success";
type NavTab = "home" | "wealth" | "transfer" | "services" | "rewards";

const NAV_ITEMS: { tab: NavTab; label: string; icon: typeof HomeIcon }[] = [
  { tab: "home", label: "Home", icon: HomeIcon },
  { tab: "wealth", label: "Wealth", icon: Sparkles },
  { tab: "transfer", label: "Transfer/Pay", icon: ArrowUpDown },
  { tab: "services", label: "Services", icon: FileText },
  { tab: "rewards", label: "Rewards", icon: Gift },
];

const BENEFICIARY = {
  name: "RUMA MINOCHA",
  iban: "AE07 0331 0000 1234 5678 901",
};

export default function BankMockupPage() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [tab, setTab] = useState<NavTab>("home");
  const [placeholderTab, setPlaceholderTab] = useState<NavTab>("wealth");
  const [amount, setAmount] = useState("");

  function goToTab(next: NavTab) {
    setTab(next);
    if (next === "home") setScreen("home");
    else if (next === "transfer") setScreen("transfer");
    else {
      setPlaceholderTab(next);
      setScreen("placeholder");
    }
  }

  const showNav = screen === "home" || screen === "transfer" || screen === "placeholder";

  return (
    <div className="min-h-screen w-full bg-neutral-200 sm:flex sm:items-center sm:justify-center sm:py-10">
      <div className="relative flex h-screen w-full flex-col overflow-hidden bg-white sm:h-[860px] sm:w-[400px] sm:rounded-[2.75rem] sm:border-[10px] sm:border-neutral-950 sm:shadow-2xl">
        <StatusBar dark={screen === "splash"} />

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {screen === "splash" && <SplashScreen onLogin={() => setScreen("home")} />}
          {screen === "home" && <HomeScreen />}
          {screen === "transfer" && (
            <TransferPayScreen onSelectBeneficiary={() => setScreen("details")} />
          )}
          {screen === "details" && (
            <TransferDetailsScreen
              amount={amount}
              onAmountChange={setAmount}
              onBack={() => setScreen("transfer")}
              onContinue={() => setScreen("success")}
            />
          )}
          {screen === "placeholder" && <PlaceholderScreen tab={placeholderTab} />}
          {screen === "success" && (
            <SuccessScreen
              amount={amount}
              onDone={() => {
                setAmount("");
                setTab("home");
                setScreen("home");
              }}
            />
          )}
        </div>

        {showNav && <BottomNav active={tab} onSelect={goToTab} />}
      </div>
    </div>
  );
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "text-white" : "text-black";
  return (
    <div className={`flex items-center justify-between px-6 pt-3 pb-1 text-[15px] font-semibold ${color}`}>
      <div className="flex items-center gap-1">
        <span>13:48</span>
        <BellOff className="h-3.5 w-3.5" strokeWidth={2.5} />
      </div>
      <div className="flex items-center gap-1.5">
        <SignalBars className={dark ? "fill-white" : "fill-black"} />
        <WifiIcon className={dark ? "fill-white" : "fill-black"} />
        <BatteryPill dark={dark} />
      </div>
    </div>
  );
}

function SignalBars({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" className={className}>
      <rect x="0" y="7" width="3" height="5" rx="0.5" />
      <rect x="5" y="5" width="3" height="7" rx="0.5" />
      <rect x="10" y="3" width="3" height="9" rx="0.5" />
      <rect x="15" y="0" width="3" height="12" rx="0.5" />
    </svg>
  );
}

function WifiIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" className={className}>
      <path d="M8 10.5a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6z" />
      <path d="M4.8 7.6a4.6 4.6 0 016.4 0l-1.4 1.4a2.6 2.6 0 00-3.6 0z" />
      <path d="M1.8 4.6a8.7 8.7 0 0112.4 0L12.8 6a6.7 6.7 0 00-9.6 0z" />
    </svg>
  );
}

function BatteryPill({ dark }: { dark: boolean }) {
  return (
    <div
      className={`relative flex h-3.5 w-6 items-center rounded-[3px] border ${
        dark ? "border-white" : "border-black"
      }`}
    >
      <div className={`m-[1.5px] h-[6px] w-[15px] rounded-[1px] ${dark ? "bg-white" : "bg-black"}`} />
      <div className={`absolute -right-[3px] h-1.5 w-[2px] rounded-r-sm ${dark ? "bg-white" : "bg-black"}`} />
    </div>
  );
}

function UAEFlag() {
  return (
    <div className="flex h-4 w-6 overflow-hidden rounded-[2px] shadow-sm">
      <div className="w-1.5 bg-red-600" />
      <div className="flex flex-1 flex-col">
        <div className="flex-1 bg-emerald-600" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-neutral-900" />
      </div>
    </div>
  );
}

function BankBadge({ label, tone }: { label: string; tone: "navy" | "red" }) {
  return (
    <span
      className={`absolute -bottom-1 -right-1 rounded-full border-2 border-white px-1.5 py-0.5 text-[9px] font-bold text-white ${
        tone === "navy" ? "bg-blue-900" : "bg-rose-600"
      }`}
    >
      {label}
    </span>
  );
}

// ---------- Splash / Login ----------

function SplashScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="flex h-full flex-col justify-between bg-gradient-to-b from-[#050813] via-[#0a1230] to-[#0b1a3f] text-white">
      <div className="px-6 pt-6">
        <div className="mb-8 flex gap-1.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full ${i === 0 ? "bg-white" : "bg-white/20"}`} />
          ))}
        </div>
        <h1 className="text-3xl font-bold leading-tight">Trade in global markets from just USD 2</h1>
        <p className="mt-3 text-sm text-white/60">
          Minimum trading fees reduced from USD 15 to just USD 2 on Global Equities and ETFs
        </p>
        <button className="mt-5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
          Start trading now
        </button>

        <div className="relative mt-10 flex items-center justify-center">
          <div className="relative w-40 rotate-[-8deg] rounded-[1.5rem] border-4 border-neutral-800 bg-neutral-950 p-2 shadow-2xl">
            <div className="flex items-end gap-1 rounded-lg bg-white p-3">
              {[6, 10, 4, 12, 8, 14, 6, 10].map((h, i) => (
                <div
                  key={i}
                  className={`w-2 rounded-sm ${i % 2 === 0 ? "bg-emerald-500" : "bg-rose-500"}`}
                  style={{ height: `${h * 4}px` }}
                />
              ))}
            </div>
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 text-4xl font-black text-blue-400/80 drop-shadow-[0_0_18px_rgba(96,165,250,0.7)]">
            $2
          </div>
        </div>
      </div>

      <div className="rounded-t-3xl bg-white px-6 pb-8 pt-5 text-black">
        <button
          onClick={onLogin}
          className="w-full rounded-xl bg-gradient-to-r from-[#0b1a3f] to-[#1d3a8f] py-4 text-center text-base font-semibold text-white"
        >
          Login
        </button>
        <div className="mt-5 flex justify-around text-xs text-neutral-600">
          <div className="flex flex-col items-center gap-1.5">
            <ArrowUpDown className="h-5 w-5" />
            <span>Currency calculator</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <MapPin className="h-5 w-5" />
            <span>Branches &amp; ATMs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Home ----------

function HomeScreen() {
  const [accountsTab, setAccountsTab] = useState<"accounts" | "loans">("accounts");

  return (
    <div className="bg-white">
      <div className="bg-gradient-to-b from-[#0a1230] via-[#12225c] to-white px-5 pb-8 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <User className="h-5 w-5 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
              <Bell className="h-4 w-4 text-white" />
              <Eye className="h-4 w-4 text-white" />
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <Search className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-white p-4 shadow-xl">
          <div className="flex gap-2">
            <button
              onClick={() => setAccountsTab("accounts")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                accountsTab === "accounts" ? "bg-[#0b1a3f] text-white" : "border border-neutral-300 text-neutral-500"
              }`}
            >
              Accounts
            </button>
            <button
              onClick={() => setAccountsTab("loans")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                accountsTab === "loans" ? "bg-[#0b1a3f] text-white" : "border border-neutral-300 text-neutral-500"
              }`}
            >
              Loans
            </button>
          </div>

          <p className="mt-4 text-sm text-neutral-500">Total balance</p>
          <p className="text-3xl font-bold text-neutral-900">AED 104,080.40</p>

          <div className="mt-4 border-t border-neutral-100 pt-4">
            <Row label="SPECIAL CURRENT ACCOUNT" value="AED 104,080.39" />
            <Row label="PLUSSAVER" value="AED 0.01" className="mt-3" />
          </div>

          <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#0b1a3f] to-[#1d3a8f] py-3 text-sm font-semibold text-white">
            Get a new product
          </button>
        </div>
      </div>

      <div className="px-5 pb-8">
        <div className="flex items-center justify-between pt-2">
          <h2 className="text-base font-bold text-neutral-900">Quick actions</h2>
          <span className="text-sm font-semibold text-blue-700">Edit</span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3 text-center">
          <QuickAction icon={Sparkles} label="What's New" />
          <QuickAction icon={Send} label="Local Transfer" />
          <QuickAction icon={Receipt} label="Bill Payment" />
          <QuickAction icon={CreditCard} label="Card Payment" />
        </div>

        <h2 className="mt-7 text-base font-bold text-neutral-900">Best suited for you</h2>
        <div className="mt-3 rounded-2xl bg-neutral-100 p-4">
          <p className="font-bold text-neutral-900">Elite Rewards Credit Card</p>
          <p className="mt-1 text-sm text-neutral-500">
            Earn up to 100,000 bonus miles with the Elite Rewards Credit Card. Apply now.
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div>
        <p className="text-[11px] font-medium tracking-wide text-neutral-500">{label}</p>
        <p className="font-bold text-neutral-900">{value}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-neutral-400" />
    </div>
  );
}

function QuickAction({ icon: Icon, label }: { icon: typeof Sparkles; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100">
        <Icon className="h-5 w-5 text-[#0b1a3f]" />
      </div>
      <span className="text-xs text-neutral-700">{label}</span>
    </div>
  );
}

// ---------- Transfer / Pay ----------

function TransferPayScreen({ onSelectBeneficiary }: { onSelectBeneficiary: () => void }) {
  const payItems = [
    { icon: Send, title: "Send money", subtitle: "Local or international" },
    { icon: MapPin, title: "Track transfers", subtitle: "Real-time updates" },
    { icon: Receipt, title: "Pay bills", subtitle: "Utilities & fines" },
    { icon: CreditCard, title: "Credit Cards", subtitle: "Pay your cards bills" },
    { icon: Smartphone, title: "Mobile number transfers", subtitle: "Send or request money" },
    { icon: Banknote, title: "Cardless withdrawal", subtitle: "Withdraw from ATMs" },
  ];

  return (
    <div className="bg-white">
      <div className="bg-gradient-to-b from-[#0a1230] via-[#12225c] to-white px-5 pb-6 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <User className="h-5 w-5 text-white" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-full bg-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-white/70" />
          <span className="text-sm text-white/70">Search by name, IBAN, or mobile number</span>
        </div>
      </div>

      <div className="px-5 pb-8">
        <div className="flex items-center justify-between pt-4">
          <h2 className="text-base font-bold text-neutral-900">Recent Beneficiaries</h2>
          <span className="text-sm font-semibold text-blue-700">View all</span>
        </div>

        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          <div className="flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center gap-1 rounded-2xl bg-neutral-100 text-neutral-700">
            <Plus className="h-5 w-5" />
            <span className="text-xs font-medium">Add</span>
          </div>
          <BeneficiaryCard name="Rajat Malhotra" badge="A" tone="navy" />
          <button onClick={onSelectBeneficiary}>
            <BeneficiaryCard name="Ms Ruma Minocha" badge="B" tone="red" />
          </button>
          <BeneficiaryCard name="Narsing Rao Boddu" badge="C" tone="navy" />
        </div>

        <h2 className="mt-7 text-base font-bold text-neutral-900">Pay &amp; transfer</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {payItems.map((item) => (
            <div key={item.title} className="rounded-2xl bg-neutral-100 p-4">
              <item.icon className="h-6 w-6 text-[#0b1a3f]" />
              <p className="mt-6 text-sm font-bold text-neutral-900">{item.title}</p>
              <p className="mt-0.5 text-xs text-neutral-500">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BeneficiaryCard({
  name,
  badge,
  tone,
}: {
  name: string;
  badge: string;
  tone: "navy" | "red";
}) {
  return (
    <div className="relative flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center rounded-2xl bg-neutral-100 px-2 text-center">
      <span className="text-[11px] font-semibold leading-tight text-neutral-800 line-clamp-2">{name}</span>
      <BankBadge label={badge} tone={tone} />
    </div>
  );
}

// ---------- Transfer Details ----------

function TransferDetailsScreen({
  amount,
  onAmountChange,
  onBack,
  onContinue,
}: {
  amount: string;
  onAmountChange: (v: string) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const numeric = parseFloat(amount || "0");
  const canContinue = numeric > 0;

  return (
    <div className="flex h-full flex-col bg-white px-5">
      <div className="relative flex items-center justify-center py-4">
        <button onClick={onBack} className="absolute left-0 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200">
          <ChevronLeft className="h-5 w-5 text-neutral-800" />
        </button>
        <h1 className="text-lg font-bold text-neutral-900">Transfer Details</h1>
      </div>

      <div className="mt-4 flex gap-4">
        <span className="pt-0.5 text-sm text-neutral-500">To</span>
        <div>
          <p className="font-bold text-neutral-900">{BENEFICIARY.name}</p>
          <p className="text-sm text-neutral-500">{BENEFICIARY.iban}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-neutral-100 p-4">
        <p className="text-sm text-neutral-500">You&apos;re transferring</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UAEFlag />
            <span className="text-base font-semibold text-neutral-900">AED</span>
            <ChevronDown className="h-4 w-4 text-neutral-500" />
          </div>
          <input
            value={amount}
            onChange={(e) => onAmountChange(e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0.00"
            inputMode="decimal"
            className="w-32 bg-transparent text-right text-4xl font-light text-neutral-900 placeholder:text-neutral-300 focus:outline-none"
          />
        </div>
        <p className="mt-2 text-xs text-neutral-500">Min AED 1.00</p>
      </div>

      <div className="mt-4 rounded-2xl bg-neutral-100">
        <div className="p-4">
          <p className="text-sm text-neutral-500">From</p>
          <div className="mt-1 flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-bold leading-tight text-neutral-900">SPECIAL CURRENT ACCOUNT</span>
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-800">*6901</span>
            </div>
            <div className="flex flex-shrink-0 items-center gap-1 pt-0.5 text-sm font-semibold text-blue-700">
              Change <ChevronDown className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-sm text-neutral-500">
            Account Balance <span className="text-neutral-700">AED 104,080.39</span>
          </p>
        </div>

        <div className="border-t border-neutral-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-500">Remaining daily limit</span>
            <span className="flex items-center gap-1 text-sm font-semibold text-blue-700">
              Edit <Pencil className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-neutral-300">
            <div className="h-1.5 w-full rounded-full bg-neutral-800" />
          </div>
          <div className="mt-2 flex items-center justify-between text-sm text-neutral-600">
            <span>AED 1,000,000.00</span>
            <span>of AED 1,000,000.00</span>
          </div>
        </div>
      </div>

      <div className="mt-auto pb-8 pt-6">
        <button
          disabled={!canContinue}
          onClick={onContinue}
          className={`w-full rounded-xl py-4 text-sm font-semibold ${
            canContinue ? "bg-gradient-to-r from-[#0b1a3f] to-[#1d3a8f] text-white" : "bg-neutral-100 text-neutral-400"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// ---------- Success ----------

function SuccessScreen({ amount, onDone }: { amount: string; onDone: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-white px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-emerald-600">
          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="text-xl font-bold text-neutral-900">Transfer submitted</h1>
      <p className="text-sm text-neutral-500">
        AED {amount || "0.00"} is on its way to {BENEFICIARY.name}.
      </p>
      <button onClick={onDone} className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#0b1a3f] to-[#1d3a8f] py-3 text-sm font-semibold text-white">
        Done
      </button>
    </div>
  );
}

// ---------- Placeholder (Wealth / Services / Rewards) ----------

function PlaceholderScreen({ tab }: { tab: NavTab }) {
  const item = NAV_ITEMS.find((n) => n.tab === tab)!;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-white px-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100">
        <item.icon className="h-6 w-6 text-[#0b1a3f]" />
      </div>
      <h1 className="text-lg font-bold text-neutral-900">{item.label}</h1>
      <p className="text-sm text-neutral-500">This section isn&apos;t part of the mockup yet.</p>
    </div>
  );
}

// ---------- Bottom nav ----------

function BottomNav({ active, onSelect }: { active: NavTab; onSelect: (tab: NavTab) => void }) {
  return (
    <div className="flex justify-around border-t border-neutral-100 bg-white/95 px-1 py-2 backdrop-blur">
      {NAV_ITEMS.map(({ tab, label, icon: Icon }) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            onClick={() => onSelect(tab)}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-1.5 ${isActive ? "bg-neutral-100" : ""}`}
          >
            <Icon className={`h-5 w-5 ${isActive ? "text-[#0b1a3f]" : "text-neutral-400"}`} strokeWidth={isActive ? 2.4 : 2} />
            <span className={`text-[10px] ${isActive ? "font-bold text-[#0b1a3f]" : "text-neutral-400"}`}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
