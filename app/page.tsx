import { FlowerHero } from "@/components/flower-hero"
import { FlowerDemo } from "@/components/flower-demo"
import { FlowerTypes } from "@/components/flower-types"
import { FlowerFeatures } from "@/components/flower-features"

export default function Home() {
  return (
    <main className="min-h-screen">
      <FlowerHero />
      <FlowerDemo />
      <FlowerTypes />
     {/*
 <FlowerFeatures />
*/}
    </main>
  )
}
