export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sysprogs.com/SmarTTY/download/',
		regex: /SmarTTY-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://sysprogs.com/files/tools/SmarTTY/SmarTTY-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://sysprogs.com/SmarTTY/download/',
	},
});
