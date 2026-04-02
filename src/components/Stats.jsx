import {
  Heart,
  Globe,
  Hospital,
  Star,
  Shield
} from "lucide-react";

export default function Stats() {

  const items = [
    {
      icon: <Heart className="text-red-500" />,
      title: "820 K+",
      desc: "пациентов получили помощь с 2014 года"
    },
    {
      icon: <Globe className="text-purple-600" />,
      title: "50",
      desc: "стран"
    },
    {
      icon: <Hospital className="text-blue-600" />,
      title: "1,500",
      desc: "клиник"
    },
    {
      icon: <Star className="text-orange-500" />,
      title: "6K+",
      desc: "отзывов"
    },
    {
      icon: <Shield className="text-green-600" />,
      title: "3K+",
      desc: "квалифицированных врачей"
    }
  ];

  const handleClick = (item) => {
    console.log("clicked:", item.title);
  };

  return (
    <section className="bg-gray-100 dark:bg-zinc-800 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 px-4">

        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => handleClick(item)}
            className="flex items-center gap-3 cursor-pointer hover:scale-105 transition"
          >
            <div className="text-3xl">{item.icon}</div>

            <div>
              <div className="text-xl font-bold">{item.title}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {item.desc}
              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}