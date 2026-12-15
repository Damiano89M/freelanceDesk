'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import GlobalSearch from '@/components/GlobalSearch';
import { useProjects } from '@/hooks/project/useProjects';
import { useTasks } from '@/hooks/tasks/useTasks';
import { useTimes } from '@/hooks/timeTracking/useTimes';
import { useCreateTime } from '@/hooks/timeTracking/useCreateTime';
import { useUpdateTime } from '@/hooks/timeTracking/useUpdateTime';
import { useNow } from '@/hooks/useNow';
import { useIsOpen } from '@/hooks/useIsOpen';
import AddTaskForm from './_components/AddTaskForm';
import TaskList from './_components/TaskList';
import { TaskStatus } from '@/types';

const STATUS_OPTIONS: { value: 'all' | TaskStatus; label: string }[] = [
  { value: 'all', label: 'Tutti gli stati' },
  { value: 'todo', label: 'Da fare' },
  { value: 'draft', label: 'Bozza' },
  { value: 'active', label: 'Attivo' },
  { value: 'completed', label: 'Completato' },
  { value: 'cancelled', label: 'Annullato' },
];

function ProjectTasks({
  projectId,
  search,
  status,
}: {
  projectId: number;
  search: string;
  status: 'all' | TaskStatus;
}) {
  const { data: tasks, isLoading, isError } = useTasks(projectId);
  const { data: timesTracking } = useTimes(projectId);
  const createTimeMutation = useCreateTime();
  const updateTimeMutation = useUpdateTime();
  const activeTimer = timesTracking?.find((t) => t.endedAt === null);
  const now = useNow(Boolean(activeTimer));

  const filteredTasks = useMemo(() => {
    const list = tasks ?? [];
    const q = search.trim().toLowerCase();
    return list.filter((task) => {
      const matchesSearch =
        !q ||
        task.title.toLowerCase().includes(q) ||
        (task.description ?? '').toLowerCase().includes(q);
      const matchesStatus = status === 'all' || task.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, status]);

  const handleStartTime = (pid: number, taskId?: number) => {
    createTimeMutation.mutate({ projectId: pid, data: { taskId } });
  };

  const handleStopTime = (timeId: number) => {
    updateTimeMutation.mutate({ timeId });
  };

  if (isLoading) {
    return (
      <div className="rounded-lg border border-[#d9d7cf] bg-white p-6 text-sm text-gray-500 shadow-md">
        Caricamento task...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-[#d9d7cf] bg-white p-6 text-sm text-red-600 shadow-md">
        Errore nel caricamento dei task.
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto rounded-lg border border-[#d9d7cf] bg-white p-4 shadow-md">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-gray-600">
          Task trovati: <span className="font-semibold text-gray-900">{filteredTasks.length}</span>
        </p>
        {activeTimer && (
          <p className="text-sm text-green-700">Timer attivo in corso</p>
        )}
      </div>

      {filteredTasks.length > 0 ? (
        <TaskList
          tasks={filteredTasks}
          onStartTimer={handleStartTime}
          onStopTimer={handleStopTime}
          projectId={projectId}
          activeTimer={activeTimer}
          timesTracking={timesTracking}
          now={now}
        />
      ) : (
        <p className="py-8 text-center text-sm text-gray-500">
          Nessun task trovato per questo progetto.
        </p>
      )}
    </div>
  );
}

const Page = () => {
  const { data: projectsData, isLoading: projectsLoading } = useProjects({ search: '', status: '', page: 1 });
  const projects = projectsData?.data ?? [];
  const [selectedProjectId, setSelectedProjectId] = useState<number | ''>('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'all' | TaskStatus>('all');
  const { isOpen, open } = useIsOpen(false);

  const effectiveProjectId = selectedProjectId === '' && projects.length > 0 ? projects[0].id : selectedProjectId;
  const selectedProject = projects.find((p) => p.id === effectiveProjectId);

  return (
    <>
      <section className="container mx-auto min-h-screen flex flex-col justify-center">
        <div>
          <div className="flex justify-between max-w-7xl mx-auto gap-4">
            <div>
              <h1 className="text-3xl font-bold border-b tracking-tight">Tasks</h1>
              <p className="mt-2 text-sm text-gray-600">
                Visualizza e gestisci i task per progetto.
              </p>
            </div>
            <button
              onClick={open}
              disabled={!effectiveProjectId}
              className="flex h-fit items-center gap-2 border text-[#171717] px-4 py-2 rounded-md hover:shadow-lg cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus />
              Aggiungi Task
            </button>
          </div>

          <div className="mt-6 flex max-w-7xl mx-auto flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-end gap-4">
              <div className="py-4">
                <label className="mb-1 block text-sm font-medium text-gray-700">Progetto</label>
                <select
                  value={effectiveProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value ? Number(e.target.value) : '')}
                  className="w-72 border border-black/30 rounded bg-white text-black p-2"
                  disabled={projectsLoading || projects.length === 0}
                >
                  {projectsLoading && <option value="">Caricamento progetti...</option>}
                  {!projectsLoading && projects.length === 0 && <option value="">Nessun progetto disponibile</option>}
                  {!projectsLoading && projects.length > 0 && (
                    <>
                      <option value="" disabled>Seleziona un progetto</option>
                      {projects.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.client?.name ? `${project.name} (${project.client.name})` : project.name}
                        </option>
                      ))}
                    </>
                  )}
                </select>
              </div>

              <GlobalSearch value={search} onChange={setSearch} placeHolder="Cerca task..." />

              <div className="py-4">
                <label className="mb-1 block text-sm font-medium text-gray-700">Stato</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'all' | TaskStatus)}
                  className="w-52 border border-black/30 rounded bg-white text-black p-2"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedProject && (
              <span className="text-gray-700 pb-4">
                Progetto: <span className="font-medium">{selectedProject.name}</span>
              </span>
            )}
          </div>

          {typeof effectiveProjectId === 'number' ? (
            <ProjectTasks projectId={effectiveProjectId} search={search} status={status} />
          ) : (
            <div className="w-full max-w-7xl mx-auto rounded-lg border border-[#d9d7cf] bg-white p-8 text-center text-sm text-gray-500 shadow-md">
              {projectsLoading ? 'Caricamento...' : 'Seleziona un progetto per vedere i task.'}
            </div>
          )}
        </div>
      </section>

      {isOpen && typeof effectiveProjectId === 'number' && (
        <section onClick={open} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div onClick={(e) => e.stopPropagation()} className="rounded-lg bg-white p-6 shadow-lg w-full max-w-xl">
            <h3 className="mb-4 text-lg font-semibold">Aggiungi Task</h3>
            <AddTaskForm projectId={effectiveProjectId} />
          </div>
        </section>
      )}
    </>
  );
};

export default Page;
