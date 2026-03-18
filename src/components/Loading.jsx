const Loading = ({ text = 'Resume tayyorlanmoqda...' }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-center text-slate-700">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
    <p className="text-sm font-semibold">{text}</p>
  </div>
);

export default Loading;
