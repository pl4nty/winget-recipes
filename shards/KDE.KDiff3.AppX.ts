import { sideloadAppx } from '../scripts/shards-lib/KDE';

export default defineShard({
	strategy: () => sideloadAppx('sdk/kdiff3', 'master', /kdiff3 VERSION (\d+)\.(\d+)\.(\d+)/),
	urls: ({ data: { url } }) => [url],
});
