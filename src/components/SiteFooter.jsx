import LatestCommit from './LatestCommit.jsx';

const portfolioRepo = 'https://github.com/arunar9363/Arun_Portfolio';

export default function SiteFooter({ showPortfolioCommit }) {
    return (
        <footer className="site-footer">
            <div className="site-footer-inner" data-cursor-surface="glow">
                {showPortfolioCommit && <LatestCommit repository={portfolioRepo} initialCommit={__PORTFOLIO_COMMIT__} />}
                <p className="site-legal">© {new Date().getFullYear()} Arun Pratap Singh. All rights reserved.</p>
            </div>
        </footer>
    );
}
