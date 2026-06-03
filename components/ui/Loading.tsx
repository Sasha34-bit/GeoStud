const Loading = () => (
  <div className="flex items-center gap-3 text-slate-200">
    <div className="h-3 w-3 animate-ping rounded-full bg-neonBlue" />
    <div className="h-3 w-3 animate-ping rounded-full bg-neonMint" style={{ animationDelay: "0.2s" }} />
    <div className="h-3 w-3 animate-ping rounded-full bg-courier" style={{ animationDelay: "0.4s" }} />
    <span className="text-sm">Загружаем данные...</span>
  </div>
);

export default Loading;
