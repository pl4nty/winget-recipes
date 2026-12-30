import { latestVCRedist } from '../../scripts/shards-lib/VCRedist';

export default defineShard({
	strategy: () => latestVCRedist('x64'),
	urls: ['{data.url}'],
});
