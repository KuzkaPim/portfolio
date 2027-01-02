export const AutomatonSoftPreview = () => {
  return (
    <div className="w-full h-full bg-linear-to-tr from-emerald-500/20 to-sky-500/20 flex items-center justify-center relative overflow-hidden">
      <div className="w-[70%] h-[70%] bg-secondary rounded-xl shadow-lg border border-layer/30 flex gap-3 p-3 z-10">
        <div className="w-1/4 bg-content-primary/5 rounded-lg p-2 flex flex-col gap-2">
          <div className="w-full h-2 rounded-full bg-accent/60" />
          <div className="w-3/4 h-2 rounded-full bg-content-primary/15" />
          <div className="w-full h-2 rounded-full bg-content-primary/15" />
          <div className="w-1/2 h-2 rounded-full bg-content-primary/15" />
        </div>

        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex-1 bg-content-primary/5 rounded-lg flex items-center gap-2 px-2">
            <div className="size-5 rounded-md bg-sky-500/40" />
            <div className="w-1/2 h-2 rounded-full bg-content-primary/15" />
            <div className="ml-auto w-8 h-3 rounded-full bg-green-500/50" />
          </div>

          <div className="flex-1 bg-secondary border border-accent/50 shadow-lg rounded-lg flex items-center gap-2 px-2 translate-x-2 -rotate-2">
            <div className="size-5 rounded-md bg-accent/60" />
            <div className="w-2/5 h-2 rounded-full bg-content-primary/15" />
            <div className="ml-auto w-8 h-3 rounded-full bg-yellow-500/50" />
          </div>

          <div className="flex-1 bg-content-primary/5 rounded-lg flex items-center gap-2 px-2">
            <div className="size-5 rounded-md bg-purple-500/40" />
            <div className="w-1/2 h-2 rounded-full bg-content-primary/15" />
            <div className="ml-auto w-8 h-3 rounded-full bg-green-500/50" />
          </div>
        </div>
      </div>
    </div>
  );
};
