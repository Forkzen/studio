export function ParkingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <style>
        {`
        @keyframes park-car {
          0% { transform: translateX(-200px); opacity: 0; }
          50% { transform: translateX(0); opacity: 1; }
          70% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes show-text {
          0%, 50% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-park-car {
          animation: park-car 2.5s ease-out forwards;
        }
        .animate-show-text {
          animation: show-text 1s ease-out 1.5s forwards;
          opacity: 0;
        }
        `}
      </style>
      <div className="w-64 h-40 relative flex items-center justify-center">
        <svg
          className="w-48 h-48 text-primary animate-park-car"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <path d="M9 17h6" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      </div>
      <h3 className="text-2xl font-semibold mt-4 animate-show-text text-foreground">
        Select a space to begin
      </h3>
      <p className="text-muted-foreground mt-2 animate-show-text">
        Choose a listing from the left to see its location on the map.
      </p>
    </div>
  )
}
