"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "../utils/utils";
import Button from "../components/Button";
import { usePaginationDisplay } from "../hooks/usePaginationDisplay";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

// Mock news data - in real app this would come from API
const newsData = [
  {
    id: 1,
    slug: "what-is-cash-out-revealing-truth",
    titleKey: "Footer.news.articles.whatIsCashOut",
    category: "announcement",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-15",
    excerpt: "Discover the truth behind cash out features and how they can benefit your gaming experience...",
    content: "Full article content here..."
  },
  {
    id: 2,
    slug: "betting-tips-strategies",
    titleKey: "Footer.news.articles.bettingTipsStrategies",
    category: "promotion",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-14",
    excerpt: "Learn about the latest promotional offers and how to maximize your rewards...",
    content: "Full article content here..."
  },
  {
    id: 3,
    slug: "platform-updates-2024",
    titleKey: "Footer.news.articles.platformUpdates2024",
    category: "update",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-13",
    excerpt: "Important updates to our platform and new features you should know about...",
    content: "Full article content here..."
  },
  {
    id: 4,
    slug: "upcoming-tournaments",
    titleKey: "Footer.news.articles.upcomingTournaments",
    category: "event",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-12",
    excerpt: "Join our upcoming events and tournaments for exciting prizes and rewards...",
    content: "Full article content here..."
  },
  {
    id: 5,
    slug: "maintenance-announcement",
    titleKey: "Footer.news.articles.maintenanceAnnouncement",
    category: "announcement",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-11",
    excerpt: "Important announcements regarding platform maintenance and improvements...",
    content: "Full article content here..."
  },
  {
    id: 6,
    slug: "new-bonus-campaigns",
    titleKey: "Footer.news.articles.newBonusCampaigns",
    category: "promotion",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-10",
    excerpt: "New promotional campaigns and bonus opportunities for all players...",
    content: "Full article content here..."
  },
  {
    id: 7,
    slug: "system-improvements",
    titleKey: "Footer.news.articles.systemImprovements",
    category: "update",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-09",
    excerpt: "System updates and performance improvements for better user experience...",
    content: "Full article content here..."
  },
  {
    id: 8,
    slug: "special-competitions",
    titleKey: "Footer.news.articles.specialCompetitions",
    category: "event",
    image: "/asset/news/news_thumnail.png",
    publishedDate: "2024-01-08",
    excerpt: "Special events and competitions with amazing prizes waiting for you...",
    content: "Full article content here..."
  }
];

export default function NewsPage() {
  const [selected, setSelected] = useState<String>('news');
  const [currentPage, setCurrentPage] = useState(1);
  const t = useTranslations("Footer.news");
  const tNews = useTranslations();
  const tabs = [
    { key: "news", label: t('news'), },
    { key: "bettingTips", label: t('bettingTips'), },
    { key: "letteryPrediction", label: t('letteryPrediction'), },
  ];

  const paginationDisplay = usePaginationDisplay(
    10,
    currentPage,
    5
  );


  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };
  return (
    <div className="min-h-screen bg-black text-white pt-[106px]  overflow-x-hidden flex flex-col">
      <div className="w-2/3 mx-auto py-10">
        <div className="py-1 bg-[#151515] flex w-fit rounded-lg mb-8 " >
          {tabs.map((tab) => (
            <Button
              key={tab.key}
              onClick={() => setSelected(tab.key)}
              variant={"transparent"}
              style={{ background: selected === tab.key ? 'linear-gradient(270deg, rgba(92, 81, 54, 0.9) -37.62%, #2A2416 47.47%, rgba(92, 81, 54, 0.9) 137.62%)' : "" }}
              className={`flex !w-[200px] items-center px-4 py-2 rounded-lg transition-colors !justify-center `}
            >
              <span className={cn("text-sm font-bold", selected === tab.key ? "text-yellow-200" : "text-white")}>{tab.label}</span>
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
          {newsData.map((news) => (
            <Link key={news.id} href={`/news/${news.slug}`}>
              <div className="bg-[#262626] rounded-lg overflow-hidden hover:transform hover:scale-[1.02] transition-all duration-300 p-3 h-full cursor-pointer">
                <div className="">
                  <Image
                    src={news.image}
                    alt={tNews(news.titleKey)}
                    width={834}
                    height={499}
                    className="object-cover w-full h-auto rounded-lg"
                  />
                </div>

                <div className="pt-4">
                  <h3 className="text-white font-medium text-sm line-clamp-2 leading-tight">
                    {tNews(news.titleKey)}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-[#A2A2A2]">
                    <span>{formatDate(news.publishedDate)}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {paginationDisplay.length > 0 && (
          <div className="flex justify-center items-center gap-2 pt-2 flex-wrap">
            {currentPage > 1 && (
              <Button
                onClick={() => setCurrentPage(currentPage - 1)}
                variant="outline"
                className="flex items-center rounded-full flex-shrink-0 cursor-pointer !h-8 !w-8 gap-2"
              >
                <FaChevronLeft size={16} />
              </Button>
            )}

            {paginationDisplay.map((page, index) => (
              page === '...' ? (
                <span key={`ellipsis-${index}`} className="text-gray-400 px-2">...</span>
              ) : (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-8 w-8 rounded-lg text-sm font-medium ${currentPage === page
                      ? "bg-[#FFEF9140] text-[#FFF29C]"
                      : "text-gray-400 hover:text-white"
                    }`}
                >
                  {page}
                </button>
              )
            ))}

            {currentPage < 10 && (
              <Button
                onClick={() => setCurrentPage(currentPage + 1)}
                variant="outline"
                className="flex items-center rounded-full flex-shrink-0 cursor-pointer !h-8 !w-8 gap-2"
              >
                <FaChevronRight size={16} />
              </Button>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}