export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://chuck.stanford.edu/release/',
		regex: /href="files\/exe\/chuck-(\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: ['https://chuck.stanford.edu/release/files/exe/chuck-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://chuck.stanford.edu/release/VERSIONS',
	},
});
