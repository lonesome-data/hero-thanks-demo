export default function NotificationBadge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -top-1 -right-1 bg-ht-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
      {count > 9 ? '9+' : count}
    </span>
  );
}
