import { Client } from "@gradio/client"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get("image") as File

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    // Convert File to Blob
    const imageBlob = new Blob([await image.arrayBuffer()], { type: image.type })

    // Connect to Gradio client
    const client = await Client.connect("g4tes/classification-flowers")

    // Call predict endpoint
    const result = await client.predict("/predict", {
      image: imageBlob,
    })

    console.log("[v0] Prediction result:", result.data)

    return NextResponse.json(result.data[0])
  } catch (error) {
    console.error("[v0] Prediction error:", error)
    return NextResponse.json({ error: "Failed to predict flower classification" }, { status: 500 })
  }
}
