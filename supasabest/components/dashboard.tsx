"use client"

import { useState } from "react"
import { CandidateList } from "@/components/candidate-list"
import { JobsList } from "@/components/jobs-list"
import { CandidateDetail } from "@/components/candidate-detail"
import { SwapSuggestions } from "@/components/swap-suggestions"
import { JobDetail } from "@/components/job-detail"
import { FilterPanel } from "@/components/filter-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { candidates, jobs } from "@/lib/data"
import type { Candidate, Job } from "@/lib/data"

interface FilterConditions {
  minExperience: number | ""
  maxSalary: number | ""
  minEngineeringScore: number | ""
  minMatchPercentage: number | ""
  availability: string
  skill: string
}

export function Dashboard() {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [selectedSwapCandidate, setSelectedSwapCandidate] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("candidates")
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>(candidates)
  const [hasActiveFilters, setHasActiveFilters] = useState(false)

  const handleApplyFilter = (filtered: Candidate[], conditions: FilterConditions) => {
    setFilteredCandidates(filtered)
    const hasFilters = Object.values(conditions).some((val) => val !== "")
    setHasActiveFilters(hasFilters)
  }

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job)
  }

  const handleSelectSwap = (candidateId: string) => {
    const candidate = candidates.find((c) => c.id.toString() === candidateId)
    if (candidate) {
      setSelectedCandidate(candidate)
      setActiveTab("candidates")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">TalentMatch AI</h1>
          <p className="text-sm text-muted-foreground">Skills-based recruitment system</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {selectedJob ? (
          <div className="space-y-6">
            <button onClick={() => setSelectedJob(null)} className="text-sm font-medium text-primary hover:underline">
              ← Back to Jobs
            </button>
            <JobDetail job={selectedJob} allCandidates={candidates} />
          </div>
        ) : selectedCandidate ? (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedCandidate(null)}
              className="text-sm font-medium text-primary hover:underline"
            >
              ← Back to Dashboard
            </button>
            <CandidateDetail candidate={selectedCandidate} allCandidates={candidates} />
          </div>
        ) : (
          <div className="space-y-6">
            <FilterPanel onApplyFilter={handleApplyFilter} allCandidates={candidates} />

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-sm grid-cols-3">
                <TabsTrigger value="candidates">
                  Candidates {hasActiveFilters && `(${filteredCandidates.length})`}
                </TabsTrigger>
                <TabsTrigger value="jobs">Open Jobs</TabsTrigger>
                <TabsTrigger value="swaps">Swaps</TabsTrigger>
              </TabsList>

              <TabsContent value="candidates" className="mt-6">
                <CandidateList candidates={filteredCandidates} onSelectCandidate={setSelectedCandidate} />
              </TabsContent>

              <TabsContent value="jobs" className="mt-6">
                <JobsList jobs={jobs} candidates={candidates} onSelectJob={handleSelectJob} />
              </TabsContent>

              <TabsContent value="swaps" className="mt-6">
                <SwapSuggestions candidates={candidates} onSelectCandidate={handleSelectSwap} />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>
    </div>
  )
}
