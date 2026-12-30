import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('GoyalSoftech.Website2APKBuilderPro', (version) => [
		`https://download.websitetoapk.com/Website.2.APK.Builder.v${version}.Installer.exe`,
	]),
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/praveshagrawal/Website-2-APK-Builder/releases/tag/v{version}',
	},
};
