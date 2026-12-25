export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://apreltech.com/SilentInstallBuilder/Doc/Introduction/Versions',
		regex: /<h2>v(\d+\.\d+\.\d+)<\/h2>/i,
	},
	version: '{version}.0',
	urls: ['https://apreltech.com/Downloads/SibSetup.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://apreltech.com/SilentInstallBuilder/Doc/Introduction/Versions',
	},
});
