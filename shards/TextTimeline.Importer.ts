export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://texttimeline.com/download/windows'],
		regex:
			/\/releases\/download\/v(?<version>\d+(?:\.\d+)+)\/TextTimeline-Importer_[^/]*_x64-setup\.exe$/i,
	},
	releaseNotes: {
		source: 'github',
		owner: 'DevDizzle',
		repo: 'texttimeline-downloads',
		tag: 'v{version}',
		cleanup: false,
	},
});
