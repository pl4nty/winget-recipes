import { latestVCRedist } from '../../scripts/shards-lib/VCRedist';

export default defineShard({
	strategy: () => latestVCRedist('arm64'),
	urls: ['{data.url}'],
});
