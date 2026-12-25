export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://updates.torguard.biz/Software/Windows/',
		regex: /torguard-setup-v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://updates.torguard.biz/Software/Windows/torguard-setup-v{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://torguard.net/blog/',
	},
});
