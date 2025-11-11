"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import type { Candidate } from "@/lib/data"

interface CandidateDetailProps {
  candidate: Candidate
  allCandidates: Candidate[]
}

export function CandidateDetail({ candidate, allCandidates }: CandidateDetailProps) {
  const availabilityScore = candidate.availability === "Immediate" ? 95 : candidate.availability === "2 weeks" ? 85 : 75

  const scoreData = [
    { name: "Engineering", value: candidate.engineeringScore },
    { name: "Match", value: candidate.matchPercentage },
    { name: "Responsiveness", value: Math.round(candidate.responsiveness * 100) },
    { name: "Availability", value: availabilityScore },
  ]

  const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b"]

  const skillsComparison = allCandidates.map((c) => ({
    name: c.name.split(" ")[0],
    engineering: c.engineeringScore,
    match: c.matchPercentage,
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <img
              src={candidate.profilePicture || "/placeholder.svg"}
              alt={candidate.name}
              className="h-24 w-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">{candidate.name}</h2>
              <p className="text-muted-foreground">{candidate.position}</p>
              <p className="text-sm text-muted-foreground mt-1">{candidate.email}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Experience</p>
                  <p className="text-lg font-semibold text-foreground">{candidate.experience} years</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Expected Salary</p>
                  <p className="text-lg font-semibold text-foreground">₹{(candidate.salary / 100000).toFixed(1)}L</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Availability</p>
                  <p className="text-lg font-semibold text-foreground">{candidate.availability}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Responsiveness</p>
                  <p className="text-lg font-semibold text-foreground">{Math.round(candidate.responsiveness * 100)}%</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scores */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Efficiency Scores</CardTitle>
            <CardDescription>Comprehensive candidate assessment</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={scoreData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  isAnimationActive={true}
                  animationDuration={800}
                  animationEasing="ease-in-out"
                >
                  {scoreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance Metrics</CardTitle>
            <CardDescription>Key indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {scoreData.map((metric, index) => (
              <div key={metric.name}>
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <p className="text-sm font-medium text-foreground">{metric.name}</p>
                  </div>
                  <p className="text-sm font-semibold text-primary">{metric.value}%</p>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-1000 ease-out"
                    style={{
                      width: `${metric.value}%`,
                      animation: `slideIn 0.8s ease-out ${index * 0.1}s forwards`,
                      transformOrigin: "left",
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
          <style jsx>{`
            @keyframes slideIn {
              from {
                width: 0;
                opacity: 0;
              }
              to {
                width: 100%;
                opacity: 1;
              }
            }
          `}</style>
        </Card>
      </div>

      {/* Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Candidate Comparison</CardTitle>
          <CardDescription>How this candidate stacks up against others</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={skillsComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="engineering"
                fill="#3b82f6"
                name="Engineering Score"
                isAnimationActive={true}
                animationDuration={800}
              />
              <Bar
                dataKey="match"
                fill="#8b5cf6"
                name="Match %"
                isAnimationActive={true}
                animationDuration={800}
                animationDelay={100}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button className="flex-1">Schedule Interview</Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          Send Offer
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          Add to Favorites
        </Button>
      </div>
    </div>
  )
}
