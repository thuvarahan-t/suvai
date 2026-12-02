import { EmptyState } from './EmptyState';

type Props = { title: string; description: string; onRetry: () => void };

export function ErrorState({ title, description, onRetry }: Props) {
  return (
    <EmptyState
      icon="wifi-off"
      tone="neutral"
      title={title}
      description={description}
      actionLabel="Try again"
      onAction={onRetry}
    />
  );
}
