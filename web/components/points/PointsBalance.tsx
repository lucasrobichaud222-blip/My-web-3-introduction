import { POINTS_SYMBOL } from "@/lib/config";

type Props = { points: number | null; failed: boolean; onRetry: () => void };

/** Just shows the number it is given: loading, error or points. */
export function PointsBalance({ points, failed, onRetry }: Props) {
  if (failed) {
    return (
      <p role="alert">
        Could not read your points.{" "}
        <button className="underline" onClick={onRetry}>Retry</button>
      </p>
    );
  }
  if (points === null) return <p className="uc-blink">Counting your points...</p>;

  return (
    <p className="font-title text-2xl text-sol-green">
      {points} {POINTS_SYMBOL}
    </p>
  );
}
