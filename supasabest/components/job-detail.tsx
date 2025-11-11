"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { Candidate, Job } from "@/lib/data"

interface JobDetailProps {
  job: Job
  allCandidates: Candidate[]
}

export function JobDetail({ job, allCandidates }: JobDetailProps) {
  const calculateJobMatch = (job: Job, candidate: Candidate): number => {
    const matchedSkills = job.requiredSkills.filter((skill) =>
      candidate.skills.some((cs) => cs.toLowerCase() === skill.toLowerCase()),
    )
    return Math.round((matchedSkills.length / job.requiredSkills.length) * 100)
  }

  const candidateMatches = allCandidates
    .map((c) => ({
      ...c,
      match: calculateJobMatch(job, c),
    }))
    .sort((a, b) => b.match - a.match)

  const chartData = candidateMatches.map((c) => ({
    name: c.name.split(" ")[0],
    match: c.match,
  }))

  return (
    <div className="space-y-6">
      {/* Job Header */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle className="text-3xl mb-2">{job.title}</CardTitle>
            <CardDescription className="text-base">{job.department} Department</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Key Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground font-medium mb-1">Experience Required</p>
              <p className="text-2xl font-bold text-foreground">{job.experience}+</p>
              <p className="text-xs text-muted-foreground">years</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground font-medium mb-1">Salary</p>
              <p className="text-2xl font-bold text-foreground">₹{(job.salary / 100000).toFixed(1)}L</p>
              <p className="text-xs text-muted-foreground">per annum</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground font-medium mb-1">Status</p>
              <Badge className="mt-1">{job.status}</Badge>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground font-medium mb-1">Applications</p>
              <p className="text-2xl font-bold text-foreground">{job.applicants}</p>
              <p className="text-xs text-muted-foreground">received</p>
            </div>
          </div>

          {/* Required Skills */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills.map((skill) => (
                <Badge key={skill} variant="default" className="text-sm py-1 px-3">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Candidate Matches Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Candidate Match Analysis</CardTitle>
          <CardDescription>How well each candidate matches the job requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="match" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Candidates */}
      <Card>
        <CardHeader>
          <CardTitle>Top Matching Candidates</CardTitle>
          <CardDescription>Ranked by skill match percentage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {candidateMatches.slice(0, 10).map((candidate, index) => {
              const matchedSkills = job.requiredSkills.filter((skill) =>
                candidate.skills.some((cs) => cs.toLowerCase() === skill.toLowerCase()),
              )
              return (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted/70 transition"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{candidate.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {matchedSkills.length} of {job.requiredSkills.length} skills match
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{candidate.match}%</p>
                    <p className="text-xs text-muted-foreground">match</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
