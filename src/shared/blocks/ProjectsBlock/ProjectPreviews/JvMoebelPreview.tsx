export const JvMoebelPreview = () => {
  return (
    <div className="w-full h-full bg-linear-to-br from-amber-500/20 to-rose-500/20 flex items-center justify-center relative overflow-hidden">
      <div className="w-[70%] h-[70%] bg-secondary rounded-xl shadow-lg border border-layer/30 flex flex-col gap-3 p-3 z-10">
        <div className="flex items-center justify-between">
          <div className="w-14 h-2.5 rounded-full bg-accent/60" />

          <div className="flex gap-1.5">
            <div className="w-6 h-2 rounded-full bg-content-primary/15" />
            <div className="w-6 h-2 rounded-full bg-content-primary/15" />
            <div className="w-6 h-2 rounded-full bg-content-primary/15" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 flex-1">
          {['🛋️', '🪑', '🛏️'].map((item) => (
            <div
              key={item}
              className="bg-content-primary/5 rounded-lg p-2 flex flex-col gap-1.5"
            >
              <div className="flex-1 flex items-center justify-center text-3xl">
                {item}
              </div>
              <div className="w-full h-1.5 rounded-full bg-content-primary/15" />
              <div className="w-1/2 h-1.5 rounded-full bg-accent/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
