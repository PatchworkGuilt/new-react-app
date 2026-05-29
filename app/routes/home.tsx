import {useState, useEffect} from "react";

const usePostingIds = () => {
    const [postingIds, setPostingIds] = useState<string[]>([]);
    useEffect(() => {
        fetch("https://hacker-news.firebaseio.com/v0/jobstories.json")
        .then(response => response.json())
        .then(data => setPostingIds(data));
    }, []);
    return postingIds;
}

const fetchPosting = async (id: string) => {
    return fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
        .then(response => response.json())
}

const formatTime = (timestamp: number) => new Date(timestamp * 1000).toLocaleString();

export const Posting = ({posting}: {posting: any}) => {
    const url = posting.url;
    return (
        <div className="px-4 py-3 border-b border-gray-200 last:border-b-0">
            {url && <a href={url} target="_blank" rel="noopener noreferrer">{posting.title}</a>}
            {!url && <div className="font-semibold text-gray-900 text-sm leading-snug">{posting.title}</div>}
            <div className="text-xs text-gray-500 mt-1">By {posting.by} · {formatTime(posting.time)}</div>
        </div>
    );
}

export default function Home() {
    const [numToDisplay, setNumToDisplay] = useState(6);
    const [postings, setPostings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [canLoadMore, setCanLoadMore] = useState(true);
    const postingIds = usePostingIds();

    useEffect(() => {
        setLoading(true);
        const promises = postingIds.slice(postings.length, postings.length + numToDisplay).map(async id => {
            const posting = await fetchPosting(id);
            setPostings(prev => [...prev, posting]);
            return posting;
        });
        Promise.all(promises).then(() => {
            setLoading(false);
            setCanLoadMore(postings.length < postingIds.length);
        });
    }, [postingIds, numToDisplay]);

    return (
        <div className="max-w-sm mx-auto mt-8 px-4">
            <h1 className="text-2xl font-bold text-orange-500 mb-3">Hacker News Jobs Board</h1>
            <div className="border border-gray-200 rounded bg-white">
                {postings.map(posting => <Posting key={posting.id} posting={posting} />)}
                {loading && <div className="px-4 py-3">Loading...</div>}
                {canLoadMore && <div className="px-4 py-3">
                    <button
                        onClick={() => setNumToDisplay(n => n + 6)}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2 px-4 rounded cursor-pointer"
                    >
                        Load more jobs
                    </button>
                </div>}
            </div>
        </div>
    );
}
