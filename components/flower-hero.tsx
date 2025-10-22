import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function FlowerHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Klasifikasi EfficientNet
          </div>

          <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight md:text-7xl">
            Identifikasi Bunga dengan{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Model EfficientNet
            </span>
          </h1>

          <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">
            Unggah gambar bunga dan dapatkan hasil klasifikasi instan dengan skor kepercayaan. Model EfficientNet kami
            mengenali 19 spesies bunga yang berbeda dengan akurasi yang luar biasa.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto">
              Coba Sekarang
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute left-1/4 top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute right-1/4 top-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
    </section>
  )
}
