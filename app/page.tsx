import CommentModal from "@/components/modals/CommentModal";
import LoadingScreen from "@/components/modals/LoadingScreen";
import PostFeed from "@/components/PostFeed";
import Sidebar from "@/components/Sidebar";
import SignUpPrompt from "@/components/SignUpPrompt";
import Widgets from "@/components/Widgets";
import Image from "next/image";

export default function Home() {
  return (

    <>
      <div className="text-[#0F1419] min-h-screen border-black
      max-w-[1400px] mx-auto flex justfiy-content-center">
        <Sidebar />
        <PostFeed />
        <Widgets />
      </div>

      <CommentModal />
      <SignUpPrompt />
      <LoadingScreen />
    </>
  );
}
