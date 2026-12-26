import { news } from "@/data/news";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function NewsList({ limit }: { limit?: number }) {
  return (
    <ul className="entry-list news-list">
      {news.slice(0, limit).map(({ date, title, link }) => {
        const [year, month] = date.split(".");
        return (
          <li className="entry" key={`${date}-${title}`}>
            <time className="entry-meta" dateTime={`${year}-${month.padStart(2, "0")}`}>
              {monthNames[Number(month) - 1]} {year}
            </time>
            <div className="news-copy">
              {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer">
                  {title}
                </a>
              ) : (
                title
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
