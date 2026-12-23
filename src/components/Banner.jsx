import './Banner.css'

const REPO = 'https://github.com/jhsapio/jhsapio.github.io'

// thin strip above the navbar while the portfolio is still being built
export default function Banner() {
  return (
    <div className="wip-banner" role="note">
      <span aria-hidden="true">🚧</span>
      <span>
        <strong>Work in progress:</strong> I'm building this portfolio in
        public, with new sections every day.{' '}
        <a href={REPO} target="_blank" rel="noreferrer">
          Follow along on GitHub
        </a>
      </span>
    </div>
  )
}
