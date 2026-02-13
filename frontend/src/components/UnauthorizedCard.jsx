const UnauthorizedCard = ({ onLogin }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 fixed top-0 left-0">

      <div
        className="max-w-md w-full p-8  rounded-2xl
                   bg-card/70 backdrop-blur-xl
                   border border-soft shadow-lg 
                   text-center"
      >
        {/* Icon */}
        <div className="mx-auto mb-4 h-14 w-14 flex items-center justify-center
                        rounded-full bg-red-500/10 text-red-400 text-3xl">
          🚫
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2">
          Unauthorized Access
        </h2>

        {/* Description */}
        <p className="opacity-70 mb-6">
          You do not have permission to view this page.
          Please login to continue.
        </p>

        {/* Button */}
        <button
          onClick={onLogin}
          className="px-6 py-2 rounded-lg
                     bg-accent text-white
                     hover:opacity-90 transition"
        >
          Go to Login
        </button>

      </div>

    </div>
  );
};

export default UnauthorizedCard;
