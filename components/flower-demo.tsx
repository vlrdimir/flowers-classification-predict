"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, ImageIcon, Loader2 } from "lucide-react"
import { FlowerResult } from "@/components/flower-result"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

type PredictionResponse = {
  label: string
  percentage: number
  probabilities: Record<string, number>
}

export function FlowerDemo() {
  const [result, setResult] = useState<PredictionResponse | null>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const predictMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append("image", file)

      const response = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Gagal melakukan prediksi")
      }

      return response.json() as Promise<PredictionResponse>
    },
    onSuccess: (data) => {
      setResult(data)
      toast.success("Prediksi berhasil!")
    },
    onError: (error) => {
      console.error("[v0] Prediction error:", error)
      toast.error("Gagal melakukan prediksi. Silakan coba lagi.")
    },
  })

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("File harus berupa gambar")
      return
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Ukuran file maksimal 10MB")
      return
    }

    setResult(null)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreviewImage(reader.result as string)
    }
    reader.readAsDataURL(file)

    // Call prediction API
    predictMutation.mutate(file)
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">Lihat Cara Kerjanya</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Unggah gambar bunga untuk melihat hasil klasifikasi instan dari model EfficientNet
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <Card className="border-2 border-dashed">
            <CardHeader>
              <CardTitle>Unggah Gambar Anda</CardTitle>
              <CardDescription>Klik untuk mengunggah gambar bunga</CardDescription>
            </CardHeader>
            <CardContent>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

              <div
                className="flex min-h-[300px] cursor-pointer flex-col items-center justify-center gap-4 rounded-lg bg-muted/50 p-8 transition-colors hover:bg-muted/70"
                onClick={handleUploadClick}
              >
                {previewImage ? (
                  <div className="relative h-full w-full">
                    <img
                      src={previewImage || "/placeholder.svg"}
                      alt="Preview"
                      className="h-full w-full rounded-lg object-cover"
                    />
                  </div>
                ) : (
                  <>
                    <div className="rounded-full bg-primary/10 p-6">
                      <ImageIcon className="h-12 w-12 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="mb-4 text-sm text-muted-foreground">Mendukung JPG, PNG, WEBP hingga 10MB</p>
                      <Button type="button" disabled={predictMutation.isPending}>
                        {predictMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Memproses...
                          </>
                        ) : (
                          <>
                            <Upload className="mr-2 h-4 w-4" />
                            Pilih File
                          </>
                        )}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Result Section */}
          {result ? (
            <FlowerResult result={result} />
          ) : (
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
              <CardHeader>
                <CardTitle>Hasil Klasifikasi</CardTitle>
                <CardDescription>
                  {predictMutation.isPending
                    ? "Sedang memproses gambar Anda..."
                    : "Hasil akan muncul di sini setelah Anda mengunggah gambar"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex min-h-[300px] items-center justify-center">
                {predictMutation.isPending ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Menganalisis gambar dengan model EfficientNet...</p>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground">
                    <p className="text-sm">Hasil akan muncul di sini</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
