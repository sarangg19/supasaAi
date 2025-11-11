"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Candidate, Job } from "@/lib/data"

interface JobsListProps {
  jobs: Job[]
  candidates: Candidate[]
  onSelectJob?: (job: Job) => void
}

export function JobsList({ jobs, candidates, onSelectJob }: JobsListProps) {
  const calculateJobMatch = (job: Job, candidate: Candidate): number => {
    const matchedSkills = job.requiredSkills.filter((skill) =>
      candidate.skills.some((cs) => cs.toLowerCase() === skill.toLowerCase()),
    )
    return Math.round((matchedSkills.length / job.requiredSkills.length) * 100)
  }

  return (
    <div className="space-y-6">
      {jobs.map((job) => {
        const topCandidates = candidates
          .map((c) => ({
            ...c,
            match: calculateJobMatch(job, c),
          }))
          .sort((a, b) => b.match - a.match)
          .slice(0, 5)

        return (
          <Card key={job.id} className="hover:border-primary/50 transition">
            <CardHeader>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-xl">{job.title}</CardTitle>
                  <CardDescription>{job.department}</CardDescription>
                </div>
                <Badge>{job.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Job Info Grid */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Required Skills</p>
                  <p className="text-base font-semibold text-foreground mt-1">{job.requiredSkills.length}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Experience</p>
                  <p className="text-base font-semibold text-foreground mt-1">{job.experience}+ years</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Salary</p>
                  <p className="text-base font-semibold text-foreground mt-1">₹{(job.salary / 100000).toFixed(1)}L</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Applicants</p>
                  <p className="text-base font-semibold text-foreground mt-1">{job.applicants}</p>
                </div>
              </div>

              {/* Skills Tags */}
              <div>
                <p className="text-sm font-medium mb-2 text-foreground">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Top Candidates */}
              <div>
                <p className="text-sm font-medium mb-3 text-foreground">Top Matching Candidates</p>
                <div className="space-y-2 mb-4">
                  {topCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <img
                          src={candidate.profilePicture || "/placeholder.svg"}
                          alt={candidate.name}
                          className="h-8 w-8 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{candidate.name}</p>
                          <p className="text-xs text-muted-foreground">{candidate.experience} years exp</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-sm font-semibold text-primary">{candidate.match}%</p>
                        <p className="text-xs text-muted-foreground">match</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full" onClick={() => onSelectJob?.(job)}>
                View Job Details
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
