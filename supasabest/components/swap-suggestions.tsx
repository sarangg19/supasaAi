"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Candidate } from "@/lib/data"

interface SwapSuggestionsProps {
  candidates: Candidate[]
  onSelectCandidate?: (candidateId: string) => void
}

export function SwapSuggestions({ candidates, onSelectCandidate }: SwapSuggestionsProps) {
  const calculateSkillSimilarity = (candidate1: Candidate, candidate2: Candidate): number => {
    const set1 = new Set(candidate1.skills.map((s) => s.toLowerCase()))
    const set2 = new Set(candidate2.skills.map((s) => s.toLowerCase()))
    const intersection = new Set([...set1].filter((x) => set2.has(x)))
    const union = new Set([...set1, ...set2])
    return Math.round((intersection.size / union.size) * 100)
  }

  const getSwapOptions = (candidate: Candidate) => {
    return candidates
      .filter((c) => c.id !== candidate.id)
      .map((c) => ({
        candidate: c,
        similarity: calculateSkillSimilarity(candidate, c),
      }))
      .filter((item) => item.similarity >= 85)
      .sort((a, b) => b.similarity - a.similarity)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-primary/10 border border-primary/20 p-4">
        <p className="text-sm text-foreground">
          <strong>Candidate Swapping:</strong> Find candidates with similar skill profiles (≥85% similarity) who can
          replace each other on projects or roles.
        </p>
      </div>

      <div className="grid gap-6">
        {candidates.map((candidate) => {
          const swapOptions = getSwapOptions(candidate)

          return (
            <Card key={candidate.id} className="hover:border-primary/50 transition">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <img
                    src={candidate.profilePicture || "/placeholder.svg"}
                    alt={candidate.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <CardTitle className="text-lg">{candidate.name}</CardTitle>
                    <CardDescription>{candidate.position}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {swapOptions.length > 0 ? (
                  <div>
                    <p className="text-sm font-medium mb-3 text-foreground">
                      Can be replaced by {swapOptions.length} candidate{swapOptions.length !== 1 ? "s" : ""}:
                    </p>
                    <div className="space-y-2">
                      {swapOptions.map(({ candidate: swapCandidate, similarity }) => (
                        <div
                          key={swapCandidate.id}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition group"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <img
                              src={swapCandidate.profilePicture || "/placeholder.svg"}
                              alt={swapCandidate.name}
                              className="h-8 w-8 rounded-full object-cover flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">{swapCandidate.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {swapCandidate.skills.filter((s) => candidate.skills.includes(s)).length} shared skills
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                            <Badge variant="default">{similarity}% match</Badge>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onSelectCandidate?.(swapCandidate.id.toString())}
                              className="opacity-0 group-hover:opacity-100 transition"
                            >
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No replacement candidates available (need ≥85% skill similarity)
                  </p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
