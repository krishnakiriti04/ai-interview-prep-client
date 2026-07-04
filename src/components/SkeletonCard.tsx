const SkeletonCard = () => (
  <div
    style={{
      width: "90%",
      margin: "0 auto 12px",
      padding: 12,
      border: "1px solid #eee",
      borderRadius: 8,
    }}
  >
    <div style={skeletonBar(60)} />
    <div style={skeletonBar(30)} />
  </div>
);

const skeletonBar = (widthPct) => ({
  width: `${widthPct}%`,
  height: 14,
  borderRadius: 4,
  marginBottom: 8,
  background: "linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%)",
  backgroundSize: "200% 100%",
  animation: "pulse 1.5s infinite",
});

export default SkeletonCard;
