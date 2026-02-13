"use client";

import ProfileSkeleton from "@/components/ProfileSkeleton";
import UnauthorizedCard from "@/components/UnauthorizedCard";
import { useAuth } from "@/context/AuthContext";
import { ProfileUser } from "@/lib/api/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  // Later this comes from API (GET /api/users/me)
  const [UserData, setUserData] = useState(null);
  const { handleLogout } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false)
  const [authen, setAuthen] = useState(true)

  async function fetchProfile() {
    try {
      const res = await ProfileUser();
      setUserData(res.user);
    } catch (error) {
        setAuthen(false)

      console.error(error);
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    async function loadProfile() {
      setLoading(true)
      await fetchProfile();
    }
    loadProfile();
  }, []);

  const onSubmitLogout = async () => {
    await handleLogout();
  };

  // const handleChangePassword = () => {
  //   console.log("Change password clicked");
  // };

  // const handleUpdateProfile = () => {
  //   console.log("Update profile clicked");
  // };

  if (loading){
    return <>
    <ProfileSkeleton/>
    </>
  }
    if (!authen) {
    return <UnauthorizedCard onLogin={()=>router.push('/login')} />
  }
    return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      {/* Profile Card */}
      <div
        className="p-8 rounded-2xl
                      bg-card/70 backdrop-blur-xl
                      border border-soft shadow-md"
      >
        {/* Profile Info */}
        <div className="space-y-4">
          <div>
            <p className="text-sm opacity-60">Username</p>
            <p className="text-lg font-medium">{UserData?.username}</p>
          </div>

          <div>
            <p className="text-sm opacity-60">Full Name</p>
            <p className="text-lg font-medium">{UserData?.fullname}</p>
          </div>

          <div>
            <p className="text-sm opacity-60">Email</p>
            <p className="text-lg font-medium">{UserData?.email}</p>
          </div>

          <div>
            <p className="text-sm opacity-60">Account Created</p>
            <p className="text-sm">
              {new Date(UserData?.createdAt).toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-sm opacity-60">Last Updated</p>
            <p className="text-sm">
              {new Date(UserData?.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {/* <button
            onClick={handleUpdateProfile}
            className="px-5 py-2 rounded-lg bg-accent text-white"
          >
            Update Profile
          </button>

          <button
            onClick={handleChangePassword}
            className="px-5 py-2 rounded-lg border border-soft hover:text-accent"
          >
            Change Password
          </button> */}

          <button
            onClick={onSubmitLogout}
            className="px-5 py-2 rounded-lg border border-soft text-red-400 hover:border-red-400"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
