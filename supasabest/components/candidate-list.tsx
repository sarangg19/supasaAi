"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Candidate } from "@/lib/data"
import { EfficiencyScore } from "@/components/efficiency-score"

interface CandidateListProps {
  candidates: Candidate[]
  onSelectCandidate: (candidate: Candidate) => void
}

export function CandidateList({ candidates, onSelectCandidate }: CandidateListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("match")

  const filteredAndSorted = candidates
    .filter(
      (c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.position.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "match") return b.matchPercentage - a.matchPercentage
      if (sortBy === "score") return b.engineeringScore - a.engineeringScore
      if (sortBy === "salary") return a.salary - b.salary
      return 0
    })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <Input
            placeholder="Search candidates by name or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="match">Match %</SelectItem>
            <SelectItem value="score">Engineering Score</SelectItem>
            <SelectItem value="salary">Salary (Low to High)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4">
        {filteredAndSorted.map((candidate) => (
          <Card
            key={candidate.id}
            className="hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => onSelectCandidate(candidate)}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4 flex-1">
                  <img
                    src={candidate.profilePicture || "/placeholder.svg"}
                    alt={candidate.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-foreground">{candidate.name}</h3>
                    <p className="text-sm text-muted-foreground">{candidate.position}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {candidate.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {candidate.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{candidate.skills.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:items-end">
                  <EfficiencyScore score={candidate.matchPercentage} />
                  <div className="flex gap-2">
                    <Badge variant="outline">{candidate.availability}</Badge>
                    <Badge variant="outline">₹{(candidate.salary / 100000).toFixed(1)}L</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAndSorted.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No candidates found matching your search.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
