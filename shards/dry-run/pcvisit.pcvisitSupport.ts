import { pcvisit } from '../../scripts/shards-lib/pcvisit';

export default defineShard({
	strategy: () => pcvisit('hostSetup', 'pcvisit_Supporter-Modul_Setup_SJ'),
	urls: ['{data.url}'],
});
