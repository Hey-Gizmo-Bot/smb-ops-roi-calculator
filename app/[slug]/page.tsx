import { notFound } from 'next/navigation'
import { getAssessment } from '@/lib/airtable'
import Hero from '@/components/roi/Hero'
import BreakdownCards from '@/components/roi/BreakdownCards'
import Charts from '@/components/roi/Charts'
import Solution from '@/components/roi/Solution'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default async function AssessmentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const assessment = await getAssessment(slug)

  if (!assessment) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-7xl">
        <Hero assessment={assessment} />
        <BreakdownCards assessment={assessment} />
        <Charts assessment={assessment} />
        <Solution assessment={assessment} />
      </main>
      <Footer />
    </div>
  )
}
