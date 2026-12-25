export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.iamcloud.net/cdm/v3/releases-latest/x64/CloudDriveMapper.msi'],
	state: {
		source: 'response-header',
		url: 'https://downloads.iamcloud.net/cdm/v3/releases-latest/x64/CloudDriveMapper.msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://cdm.iamcloud.info/docs/Content/Changelog/Changelog_WithTiles.htm',
	},
});
