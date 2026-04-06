"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import Footer from "../../components/Footer";

const newsData = [
    {
        id: 1,
        slug: "what-is-cash-out-revealing-truth",
        titleKey: "whatIsCashOut.title",
        category: "announcement",
        image: "https://cdn-du.testingsystem.xyz/asset/news/news_post.png",
        publishedDate: "2024-01-15",
        authorKey: "Footer.news.detailPage.author",
        readTimeKey: "Footer.news.detailPage.readTime",
        excerptKey: "Footer.news.detailPage.whatIsCashOut.intro",
        contentKey: "Footer.news.detailPage.whatIsCashOut.content"
    },
    {
        id: 2,
        slug: "betting-tips-strategies",
        titleKey: "bettingTips.title",
        category: "tips",
        image: "https://cdn-du.testingsystem.xyz/asset/news/news_post.png",
        publishedDate: "2024-01-14",
        authorKey: "author",
        readTimeKey: "readTime",
        excerptKey: "bettingTips.intro",
        contentKey: "bettingTips.content"
    }
];

export default function NewsDetailPage() {
    const params = useParams();
    const t = useTranslations("Footer.news");
    const tDetail = useTranslations("Footer.news.detailPage");
    const tCashOut = useTranslations("Footer.news.detailPage.whatIsCashOut");
    const slug = params.slug as string;

    const article = newsData.find(news => news.slug === slug);

    if (!article) {
        return (
            <div className="min-h-screen bg-black text-white pt-[106px]  overflow-x-hidden flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold mb-4">{tDetail("articleNotFound")}</h1>
                <p className="text-gray-400">{tDetail("articleNotFoundDescription")}</p>
            </div>
        );
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    const renderArticleContent = () => {
        if (slug === "what-is-cash-out-revealing-truth") {
            return (
                <div className="prose prose-invert max-w-none text-xs">
                    {/* Article Text */}
                    <div className="text-gray-300 leading-relaxed space-y-3 mb-3">
                        <p>
                            {tCashOut("intro")}
                        </p>
                        <p className="text-white text-[13px] font-bold">{tCashOut("definition")}</p>
                        <p>
                            {tCashOut("definitionContent")}
                        </p>

                        <p>
                            {tCashOut("additionalInfo")}
                        </p>

                        <p>{tCashOut("types")}</p>
                    </div>

                    {/* Article Image */}
                    <div className="my-4">
                        <Image
                            src={article.image}
                            alt={tDetail(article.titleKey)}
                            width={2760}
                            height={1357}
                            className="w-full h-auto rounded-lg"
                        />
                    </div>

                    {/* More Content */}
                    <div className="text-gray-300 leading-relaxed space-y-3">
                        <h2 className="text-white text-[13px] font-bold">
                            {tCashOut("howItWorks")}
                        </h2>
                        <p>
                            {tCashOut("howItWorksContent")}
                        </p>

                        <p>
                            {tCashOut("example")}
                        </p>

                        <h2 className="text-white text-[13px] font-bold">
                            {tCashOut("whenToUse")}
                        </h2>
                        <p>
                            {tCashOut("whenToUseContent")}
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                            {tCashOut.raw("whenToUseList").map((item: string, index: number) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>

                        <p>
                            {tCashOut("importantNote")}
                        </p>

                        <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-6 mt-8">
                            <h3 className="text-yellow-400 font-bold mb-3 flex items-center gap-2">
                                💡 {t("proTip")}
                            </h3>
                            <p className="text-gray-300">
                                {tCashOut("proTip")}
                            </p>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="prose prose-invert max-w-none text-xs">
                <div className="text-gray-300 leading-relaxed space-y-3 mb-3">
                    <p>{tDetail(article.excerptKey)}</p>
                    <p>{tDetail(article.contentKey)}</p>
                </div>

                <div className="my-4">
                    <Image
                        src={article.image}
                        alt={tDetail(article.titleKey)}
                        width={2760}
                        height={1357}
                        className="w-full h-auto rounded-lg"
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-black text-white pt-[106px]  overflow-x-hidden flex flex-col">
            {/* Breadcrumb */}
            <div className="w-2/3  mx-auto px-4 py-4">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span>{t('news')}</span>
                    <span>/</span>
                    <span className="text-white">{t('detail')}</span>
                </div>
                <span className="text-[#A4AAAE] text-[10px]">{t("publishedOn")} {formatDate(article.publishedDate)}</span>

            </div>
            {/* Main Content */}
            <div className="w-2/3  mx-auto px-4 pb-12">
                {/* Article Header */}
                <div className="mb-4">
                    <h1 className="text-xl font-bold text-white mb-4 leading-tight">
                        {tDetail(article.titleKey)}
                    </h1>

                </div>

                {renderArticleContent()}
            </div>

            <Footer />
        </div>
    );
}