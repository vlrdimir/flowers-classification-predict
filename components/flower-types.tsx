import { Card, CardContent } from "@/components/ui/card"

const flowers = [
  "Astilbe",
  "Bellflower",
  "Black Eyed Susan",
  "Calendula",
  "California Poppy",
  "Carnation",
  "Common Daisy",
  "Coreopsis",
  "Daffodil",
  "Dandelion",
  "Iris",
  "Lavender",
  "Lotus",
  "Magnolia",
  "Orchid",
  "Rose",
  "Sunflower",
  "Tulip",
  "Water Lily",
]

export function FlowerTypes() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">19 Spesies Bunga</h2>
            <p className="text-pretty text-lg text-muted-foreground">
              Model EfficientNet kami dapat mengidentifikasi bunga-bunga indah ini dengan akurat
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {flowers.map((flower) => (
              <Card
                key={flower}
                className="group cursor-pointer transition-all hover:scale-105 hover:border-primary/50 hover:shadow-lg"
              >
                <CardContent className="flex min-h-[100px] items-center justify-center p-4">
                  <p className="text-balance text-center text-sm font-medium group-hover:text-primary">{flower}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
