import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('Flexense.SysGaugeUltimate', (version) => [
		`https://www.sysgauge.com/setups/sysgaugeult_setup_v${version}.exe`,
		`https://www.sysgauge.com/setups_x64/sysgaugeult_setup_v${version}_x64.exe`,
	]),
	releaseNotes: {
		releaseNotesUrl: 'https://www.sysgauge.com/news.html',
	},
};
