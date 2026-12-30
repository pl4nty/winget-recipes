import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('FlamingoAI.OpenFrameClient', (version) => [
		`https://openframe.ai/v0/api/assets/download?agent=client&platform=windows&version=${version}`,
	]),
	releaseNotes: {
		releaseNotesUrl: 'https://www.flamingo.run/roadmap-and-releases?tab=product-releases',
	},
};
