import { Link } from "react-router-dom";
import "./chatList.css"; // تأكد من استيراد ملف CSS
import { useQuery } from "@tanstack/react-query";

// تقبل onClose كـ prop لإغلاق القائمة بعد النقر على رابط
const ChatList = ({ onClose }) => {
  const { isPending, error, data } = useQuery({
    queryKey: ["userChats"],
    queryFn: () =>
      fetch(`${import.meta.env.VITE_API_URL}/api/userchats`, {
        credentials: "include",
      }).then((res) => res.json()),
  });

  const handleLinkClick = () => {
    if (onClose) {
      onClose(); // إغلاق القائمة بعد النقر على الرابط
    }
  };

  return (
    <div className="chatList">
      <span className="title">DASHBOARD</span>
      <Link to="/dashboard" onClick={handleLinkClick}>
        Create a new Chat
      </Link>
      <Link to="/" onClick={handleLinkClick}>
        Explore Novi AI
      </Link>
      <Link to="/" onClick={handleLinkClick}>
        Contact
      </Link>
      <hr />
      <span className="title">RECENT CHATS</span>
      <div className="list">
        {isPending
          ? "Loading..."
          : error
          ? "Something went wrong!"
          : data?.map((chat) => (
              <Link
                to={`/dashboard/chats/${chat._id}`}
                key={chat._id}
                onClick={handleLinkClick}
              >
                {chat.title}
              </Link>
            ))}
      </div>
      <hr />
      <div className="upgrade" onClick={handleLinkClick}>
        {" "}
        {/* يمكن جعلها قابلة للنقر */}
        <img src="/logo.png" alt="" />
        <div className="texts">
          <span>Upgrade to Novi AI Pro</span>
          <span>Get unlimited access to all features</span>
        </div>
      </div>
    </div>
  );
};

export default ChatList;