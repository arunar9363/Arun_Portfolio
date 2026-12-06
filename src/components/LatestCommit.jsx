import { useEffect, useState } from 'react';

const formatDate = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
});

export default function LatestCommit({ repository, initialCommit = null }) {
    const [commit, setCommit] = useState(initialCommit);

    useEffect(() => {
        const controller = new AbortController();
        const { pathname } = new URL(repository);

        async function loadCommit() {
            try {
                const response = await fetch(`https://api.github.com/repos${pathname}/commits?per_page=1`, {
                    signal: controller.signal,
                });
                if (!response.ok) return;

                const [latest] = await response.json();
                const date = latest?.commit?.committer?.date;
                const message = latest?.commit?.message?.split('\n')[0];
                if (!controller.signal.aborted && typeof latest?.sha === 'string' && message && Number.isFinite(Date.parse(date))) {
                    setCommit({ sha: latest.sha, message, date });
                }
            } catch {
                // Keep the initial commit or the GitHub history link when the request fails.
            }
        }

        loadCommit();
        return () => controller.abort();
    }, [repository]);

    return (
        <div className="latest-commit">
            <span className="latest-commit-label">Latest commit</span>
            {commit ? (
                <>
                    <a href={`${repository}/commit/${commit.sha}`} target="_blank" rel="noopener">
                        <code>{commit.sha.slice(0, 7)}</code>
                        <span>{commit.message}</span>
                    </a>
                    <time dateTime={commit.date}>{formatDate.format(new Date(commit.date))}</time>
                </>
            ) : (
                <a href={`${repository}/commits`} target="_blank" rel="noopener">
                    View commit history <span aria-hidden="true">↗</span>
                </a>
            )}
        </div>
    );
}
