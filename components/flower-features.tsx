import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Shield, Sparkles, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Sangat Cepat",
    description: "Dapatkan hasil klasifikasi dalam milidetik dengan model EfficientNet yang dioptimalkan",
  },
  {
    icon: Shield,
    title: "Akurasi Tinggi",
    description: "Dilatih dengan ribuan gambar untuk identifikasi bunga yang presisi",
  },
  {
    icon: Sparkles,
    title: "Mudah Digunakan",
    description: "Antarmuka unggah sederhana dengan hasil instan dan probabilitas detail",
  },
  {
    icon: TrendingUp,
    title: "Skor Kepercayaan",
    description: "Lihat rincian probabilitas detail untuk semua 19 spesies bunga",
  },
]

export function FlowerFeatures() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">Mengapa Memilih Klasifikasi Kami</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Didukung oleh model EfficientNet untuk identifikasi bunga yang akurat
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="border-2 transition-all hover:border-primary/50">
                <CardHeader>
                  <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
