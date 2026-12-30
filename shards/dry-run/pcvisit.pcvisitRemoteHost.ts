import { pcvisit } from '../../scripts/shards-lib/pcvisit';

export default defineShard({
	strategy: () => pcvisit('remoteHostSetup', 'pcvisit_Remote-Host_Setup'),
	urls: ['{data.url}'],
});
