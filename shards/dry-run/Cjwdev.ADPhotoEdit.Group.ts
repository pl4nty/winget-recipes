import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

function adPhotoEdit(folder: string, name: string, extension: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://cjwdev.com/Software/ADPhotoEdit/${folder}.zip`,
				overrides: {
					Architecture: 'x86',
				},
				nestedInstallerMatches: [`${name}.${extension}`],
			},
		],
		releaseNotes: versionHistory('ADPhotoEdit'),
	});
}

export default {
	'Cjwdev.ADPhotoEdit.Bulk.Trial': adPhotoEdit(
		'Bulk/ADPhotoEditBulkTrialSetup',
		'ADPhotoEditSetup',
		'msi',
	),
	'Cjwdev.ADPhotoEdit.Free': adPhotoEdit('ADPhotoEditSetup', 'ADPhotoEditFreeSetup', 'exe'),
};
