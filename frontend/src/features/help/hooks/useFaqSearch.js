import { useState, useMemo } from 'react';
import { faqs } from '../data/helpData';

export const useFaqSearch = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const filteredFaqs = useMemo(() => {
        return faqs.filter((faq) => {
        const questionText = faq.question.toLowerCase();
        const answerText = faq.answer.toLowerCase();

        const matchesSearch =
            questionText.includes(searchQuery.toLowerCase()) ||
            answerText.includes(searchQuery.toLowerCase());

        const matchesCategory =
            activeCategory === "All" || faq.category === activeCategory;

        return matchesSearch && matchesCategory;
        });
    }, [searchQuery, activeCategory]);

    return {
        openIndex,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        toggleFAQ,
        filteredFaqs
    };
};