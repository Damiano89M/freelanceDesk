import { memo } from "react";
import { Quote } from "@/types";
import QuoteCard from "./QuoteCard";

type QuoteListProps = {
    quotes: Quote[];
};

const QuoteList = memo(({ quotes }: QuoteListProps) => {
    return (
        <div className="space-y-4">
            {quotes.map((quote) => (
                <QuoteCard
                    key={quote.id}
                    quote={quote}
                />
            ))}
        </div>
    );
});

export default QuoteList;