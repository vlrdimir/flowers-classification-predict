import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

interface FlowerResultProps {
  result: {
    label: string
    percentage: number
    probabilities: Record<string, number>
  }
}

export function FlowerResult({ result }: FlowerResultProps) {
  const topPredictions = Object.entries(result.probabilities)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .filter(([, prob]) => prob > 0)

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Classification Result
            </CardTitle>
            <CardDescription>AI prediction with confidence scores</CardDescription>
          </div>
          <Badge className="bg-primary text-primary-foreground">{result.percentage}%</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Result */}
        <div className="rounded-lg bg-card p-4">
          <p className="mb-2 text-sm font-medium text-muted-foreground">Detected Flower</p>
          <p className="text-2xl font-bold capitalize">{result.label.replace(/_/g, " ")}</p>
        </div>

        {/* Top Predictions */}
        <div className="space-y-3">
          <p className="text-sm font-medium">Top Predictions</p>
          {topPredictions.map(([flower, probability]) => (
            <div key={flower} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="capitalize text-muted-foreground">{flower.replace(/_/g, " ")}</span>
                <span className="font-medium">{probability.toFixed(2)}%</span>
              </div>
              <Progress value={probability} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
