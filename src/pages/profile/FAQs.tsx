import { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { PiBellBold } from "react-icons/pi";
import FAQTabs from "../../components/faqs/FAQTabs";
import FAQSearch from "../../components/home/SearchBar";
import FAQItem from "../../components/faqs/FAQItem";
import { faqs, type FAQCategory } from "../../data/faqs";

const FAQs = () => {
  const [activeTab, setActiveTab] = useState<FAQCategory>("General");
  const [search, setSearch] = useState("");

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory =
      activeTab === "General" || faq.category === activeTab;

    const matchesSearch = faq.question
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <PageLayout>
      <PageHeader
        title="FAQs"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="">
        <FAQTabs active={activeTab} onChange={setActiveTab} />

        <FAQSearch
          value={search}
          onChange={setSearch}
          placeholder={"Search for questions..."}
        />

        <div className="mt-4 flex flex-col gap-3">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => (
              <FAQItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
              />
            ))
          ) : (
            <p className="py-20 text-center text-sm text-gray-400">
              No questions found
            </p>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default FAQs;
