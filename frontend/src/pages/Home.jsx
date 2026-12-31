import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="grid gap-4 p-6 sm:grid-cols-3">
        <Card title="Inventory" text="Track products and stock levels." />
        <Card title="Sales" text="Record daily sales and purchases." />
        <Card title="AI Invoices" text="Extract items from invoices (planned)." />
      </section>
    </>
  )
}