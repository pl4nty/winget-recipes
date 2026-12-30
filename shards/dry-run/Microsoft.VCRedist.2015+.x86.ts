import { latestVCRedist } from '../../scripts/shards-lib/VCRedist';

export default defineShard({
	strategy: () => latestVCRedist('x86'),
	urls: ['{data.url}'],
});
