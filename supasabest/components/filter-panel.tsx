"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Candidate } from "@/lib/data"

interface FilterConditions {
  minExperience: number | ""
  maxSalary: number | ""
  minEngineeringScore: number | ""
  minMatchPercentage: number | ""
  availability: string
  skill: string
}

interface FilterPanelProps {
  onApplyFilter: (filteredCandidates: Candidate[], conditions: FilterConditions) => void
  allCandidates: Candidate[]
}

export function FilterPanel({ onApplyFilter, allCandidates }: FilterPanelProps) {
  const [conditions, setConditions] = useState<FilterConditions>({
    minExperience: "",
    maxSalary: "",
    minEngineeringScore: "",
    minMatchPercentage: "",
    availability: "",
    skill: "",
  })

  const [showFilters, setShowFilters] = useState(false)

  const handleApplyFilter = () => {
    const filtered = allCandidates.filter((candidate) => {
      if (conditions.minExperience !== "" && candidate.experience < Number(conditions.minExperience)) {
        return false
      }

      if (conditions.maxSalary !== "" && candidate.salary > Number(conditions.maxSalary)) {
        return false
      }

      if (
        conditions.minEngineeringScore !== "" &&
        candidate.engineeringScore < Number(conditions.minEngineeringScore)
      ) {
        return false
      }

      if (conditions.minMatchPercentage !== "" && candidate.matchPercentage < Number(conditions.minMatchPercentage)) {
        return false
      }

      if (conditions.availability && candidate.availability !== conditions.availability) {
        return false
      }

      if (conditions.skill && !candidate.skills.some((s) => s.toLowerCase().includes(conditions.skill.toLowerCase()))) {
        return false
      }

      return true
    })

    onApplyFilter(filtered, conditions)
  }

  const handleReset = () => {
    setConditions({
      minExperience: "",
      maxSalary: "",
      minEngineeringScore: "",
      minMatchPercentage: "",
      availability: "",
      skill: "",
    })
    onApplyFilter(allCandidates, {
      minExperience: "",
      maxSalary: "",
      minEngineeringScore: "",
      minMatchPercentage: "",
      availability: "",
      skill: "",
    })
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="cursor-pointer" onClick={() => setShowFilters(!showFilters)}>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Filter Candidates</CardTitle>
            <CardDescription>Set conditions to filter candidates based on your requirements</CardDescription>
          </div>
          <span className="text-xs text-muted-foreground">{showFilters ? "▼" : "▶"}</span>
        </div>
      </CardHeader>

      {showFilters && (
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Minimum Experience */}
            <div className="space-y-2">
              <Label htmlFor="minExperience">Minimum Experience (Years)</Label>
              <Input
                id="minExperience"
                type="number"
                placeholder="e.g., 3"
                value={conditions.minExperience}
                onChange={(e) =>
                  setConditions({ ...conditions, minExperience: e.target.value === "" ? "" : Number(e.target.value) })
                }
              />
            </div>

            {/* Maximum Salary */}
            <div className="space-y-2">
              <Label htmlFor="maxSalary">Maximum Salary (₹)</Label>
              <Input
                id="maxSalary"
                type="number"
                placeholder="e.g., 1500000"
                value={conditions.maxSalary}
                onChange={(e) =>
                  setConditions({ ...conditions, maxSalary: e.target.value === "" ? "" : Number(e.target.value) })
                }
              />
            </div>

            {/* Minimum Engineering Score */}
            <div className="space-y-2">
              <Label htmlFor="minEngineeringScore">Minimum Engineering Score</Label>
              <Input
                id="minEngineeringScore"
                type="number"
                placeholder="e.g., 85"
                min="0"
                max="100"
                value={conditions.minEngineeringScore}
                onChange={(e) =>
                  setConditions({
                    ...conditions,
                    minEngineeringScore: e.target.value === "" ? "" : Number(e.target.value),
                  })
                }
              />
            </div>

            {/* Minimum Match Percentage */}
            <div className="space-y-2">
              <Label htmlFor="minMatchPercentage">Minimum Match Percentage</Label>
              <Input
                id="minMatchPercentage"
                type="number"
                placeholder="e.g., 80"
                min="0"
                max="100"
                value={conditions.minMatchPercentage}
                onChange={(e) =>
                  setConditions({
                    ...conditions,
                    minMatchPercentage: e.target.value === "" ? "" : Number(e.target.value),
                  })
                }
              />
            </div>

            {/* Availability */}
            <div className="space-y-2">
              <Label htmlFor="availability">Availability</Label>
              <select
                id="availability"
                value={conditions.availability}
                onChange={(e) => setConditions({ ...conditions, availability: e.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground"
              >
                <option value="">All Availabilities</option>
                <option value="Immediate">Immediate</option>
                <option value="2 weeks">2 weeks</option>
                <option value="3 weeks">3 weeks</option>
              </select>
            </div>

            {/* Skill Search */}
            <div className="space-y-2">
              <Label htmlFor="skill">Search by Skill</Label>
              <Input
                id="skill"
                type="text"
                placeholder="e.g., React, Python"
                value={conditions.skill}
                onChange={(e) => setConditions({ ...conditions, skill: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={handleApplyFilter} className="flex-1 bg-primary hover:bg-primary/90">
              Apply Filters
            </Button>
            <Button onClick={handleReset} variant="outline" className="flex-1 bg-transparent">
              Reset
            </Button>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
