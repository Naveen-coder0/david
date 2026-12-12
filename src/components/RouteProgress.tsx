export interface RouteProgressProps {
  readonly state: 'idle' | 'active' | 'done';
}

export function RouteProgress({ state }: RouteProgressProps) {
  const cls =
    state === 'active'
      ? 'route-progress is-active'
      : state === 'done'
        ? 'route-progress is-done'
        : 'route-progress';

  return <div className={cls} aria-hidden="true" />;
}
