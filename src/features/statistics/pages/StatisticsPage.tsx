import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, AlertTriangle, BarChart3 } from 'lucide-react';
import { Spinner, EmptyState, Select } from '@/shared/components/ui';
import { useProjects } from '@/features/projects/hooks/useProjects';
import { useStatistics } from '../hooks/useStatistics';
import { StatMetricCard } from '../components/StatMetricCard';
import { StatusDonutChart } from '../components/StatusDonutChart';
import { PriorityBarChart } from '../components/PriorityBarChart';
import { ProjectCompletionChart } from '../components/ProjectCompletionChart';
import { CompletionTrendChart } from '../components/CompletionTrendChart';

export function StatisticsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const projectId = searchParams.get('project') ?? undefined;

  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: stats, isLoading: statsLoading } = useStatistics(projectId);

  const selectedProject = useMemo(
    () => projects?.find((p) => p.id === projectId),
    [projects, projectId],
  );

  const handleProjectChange = (value: string) => {
    if (value) {
      setSearchParams({ project: value });
    } else {
      setSearchParams({});
    }
  };

  const isLoading = projectsLoading || statsLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!stats || stats.overview.total === 0) {
    return (
      <div className="mx-auto max-w-6xl p-6">
        <PageHeader
          projects={projects ?? []}
          projectId={projectId}
          onProjectChange={handleProjectChange}
          subtitle={selectedProject ? `Metrics for ${selectedProject.name}` : undefined}
        />
        <EmptyState
          icon={<BarChart3 className="h-6 w-6" />}
          title="No data yet"
          description="Create tasks in your projects to see completion metrics and trends."
        />
      </div>
    );
  }

  const { overview } = stats;

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-6">
      <PageHeader
        projects={projects ?? []}
        projectId={projectId}
        onProjectChange={handleProjectChange}
        subtitle={selectedProject ? `Metrics for ${selectedProject.name}` : undefined}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatMetricCard label="Total Tasks" value={overview.total} icon={BarChart3} />
        <StatMetricCard label="In Progress" value={overview.inProgress} icon={Clock} />
        <StatMetricCard
          label="Overdue"
          value={overview.overdue}
          icon={AlertTriangle}
          variant="warning"
        />
        <StatMetricCard
          label="Completion Rate"
          value={overview.completionRate}
          suffix="%"
          icon={CheckCircle2}
          variant="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Status Breakdown">
          <StatusDonutChart data={stats.statusBreakdown} total={overview.total} />
        </ChartCard>

        <ChartCard title="Priority Distribution">
          <PriorityBarChart data={stats.priorityBreakdown} />
        </ChartCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Project Completion">
          <ProjectCompletionChart data={stats.projectCompletion} />
        </ChartCard>

        <ChartCard title="14-Day Activity Trend">
          <CompletionTrendChart data={stats.completionTrend} />
        </ChartCard>
      </div>
    </div>
  );
}

function PageHeader({
  projects,
  projectId,
  onProjectChange,
  subtitle,
}: {
  projects: { id: string; name: string }[];
  projectId?: string;
  onProjectChange: (value: string) => void;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold">Statistics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {subtitle ?? 'Completion metrics and trends across your work'}
        </p>
      </div>

      <div className="w-full sm:w-56">
        <label htmlFor="stats-project-filter" className="sr-only">
          Filter by project
        </label>
        <Select
          id="stats-project-filter"
          value={projectId ?? ''}
          onChange={(e) => {
            onProjectChange(e.target.value);
          }}
        >
          <option value="">All projects</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-surface p-5">
      <h2 className="mb-4 text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </section>
  );
}
