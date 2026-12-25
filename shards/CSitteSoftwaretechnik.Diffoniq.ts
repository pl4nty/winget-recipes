export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://diffoniq.com/download/',
		regex: /Diffoniq-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://diffoniq.com/files/Diffoniq-{version}-x64.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://diffoniq.com/changelog/',
	},
});
