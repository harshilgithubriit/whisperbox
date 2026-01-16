import { AcceptMessages } from "@/components/AcceptMessages";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ShowMessages } from "@/components/ShowMessages";
import User from "@/model/user";
import { connectToDatabase } from "@/lib/database";
import { CopyLinkBox } from "@/components/CopyLinkBox";
import { AICaptionGenerator } from "@/components/AICaptionGenerator";

// Base URL for generating public anonymous message link
const BASE_URL: string = process.env.BASE_URL ?? "http://localhost:3000";

const DashboardPage = async () => {
  // Fetch current authenticated session
  const session = await getServerSession(authOptions);

  // Redirect unauthenticated users
  if (!session || !session.user) {
    redirect("/");
  }

  // ✅ Type-safe user extraction
  const { id, username } = session.user as {
    id: string;
    username: string;
  };

  let isAccepting = false;

  try {
    await connectToDatabase();

    // Fetch user preferences (accepting messages or not)
    const user = await User.findById(id);
    if (user) {
      isAccepting = user.isAccepting;
    }
  } catch (error) {
    console.error("Error fetching dashboard user data:", error);
  }

  // Public link that others can use to send anonymous messages
  const uniqueLink = `${BASE_URL}/u/${username}`;

  return (
    <section className="w-full min-h-[100vh] mx-auto px-5 py-20">
      <h1 className="text-center text-4xl font-bold tracking-tight mb-3">
        Welcome back, {username}
      </h1>

      <p className="text-center text-gray-500 mb-10">
        Share your link to receive honest and anonymous messages.
      </p>

      <div className="w-full">
        <CopyLinkBox uniqueLink={uniqueLink} />
        <AcceptMessages username={username} isAccepting={isAccepting} />
      </div>

      {/* ✅ AI Caption Generator */}
      <AICaptionGenerator />

      {/* Displays all received anonymous messages */}
      <ShowMessages />
    </section>
  );
};

export default DashboardPage;
