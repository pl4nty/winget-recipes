import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/ADPhotoEdit/Bulk/ADPhotoEditBulkTrialSetup.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['ADPhotoEditSetup.msi'],
		},
	],
	releaseNotes: versionHistory('ADPhotoEdit'),
});
