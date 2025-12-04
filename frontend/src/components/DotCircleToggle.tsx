
interface DotCircleToggleProps {
  opened: boolean;
  onClick: () => void;
  size?: number;
}

export default function DotCircleToggle({
  opened,
  onClick,
  size = 22,
}: DotCircleToggleProps) {
  const strokeWidth = 2;

  return (
    <div
      onClick={onClick}
      style={{
        width: size,
        height: size,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {!opened ? (
        // DOT
        <svg width={size} height={size} viewBox="0 0 20 20">
          <circle
            cx="10"
            cy="10"
            r="3"
            fill="black"
            style={{
              transition: "all 0.25s ease",
            }}
          />
        </svg>
      ) : (
        // CIRCLE
        <svg width={size} height={size} viewBox="0 0 20 20">
          <circle
            cx="10"
            cy="10"
            r="7"
            fill="none"
            stroke="black"
            strokeWidth={strokeWidth}
            style={{
              transition: "all 0.25s ease",
            }}
          />
        </svg>
      )}
    </div>
  );
}