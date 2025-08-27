import ExpensesChart from './components/ExpensesChart'

export default function App() {
  return (
    <div className="w-full max-w-md">
      <header className="bg-soft-red text-very-pale-orange rounded-2xl px-6 py-5 mb-4 shadow-smooth">
        <p className="text-sm opacity-90">My balance</p>
        <div className="text-2xl font-bold">$921.48</div>
      </header>
      <main className="bg-very-pale-orange rounded-2xl p-6 shadow-smooth">
        <h1 className="text-dark-brown text-2xl font-bold mb-6">Spending - Last 7 days</h1>
        <ExpensesChart />
        <hr className="my-6 border-cream" />
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-medium-brown">Total this month</p>
            <p className="text-3xl font-bold text-dark-brown">$478.33</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-dark-brown">+2.4%</p>
            <p className="text-sm text-medium-brown">from last month</p>
          </div>
        </div>
      </main>
    </div>
  )
}