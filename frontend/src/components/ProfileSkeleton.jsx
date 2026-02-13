const ProfileSkeleton = () => {
    return (
        <div className="max-w-3xl mx-auto p-6">
            {/* Page Title Skeleton */}
            <div className="h-9 w-40 bg-gray-700/40 rounded-md mb-6 animate-pulse"></div>

            {/* Card */}
            <div
                className="p-8 rounded-2xl
                   bg-card/70 backdrop-blur-xl
                   border border-soft shadow-md
                   animate-pulse"
            >
                {/* Profile Info */}
                <div className="space-y-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i}>
                            {/* Label */}
                            <div className="h-3 w-24 bg-gray-700/40 rounded mb-2"></div>

                            {/* Value */}
                            <div className="h-5 w-64 bg-gray-700/60 rounded"></div>
                        </div>
                    ))}
                </div>

                {/* Buttons */}
                <div className="mt-8 flex gap-3">
                    <div className="h-10 w-28 bg-gray-700/50 rounded-lg"></div>
                    {/* <div className="h-10 w-28 bg-gray-700/50 rounded-lg"></div> */}
                </div>
            </div>
        </div>
    );
};

export default ProfileSkeleton;
