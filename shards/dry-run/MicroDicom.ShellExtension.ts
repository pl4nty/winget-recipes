export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microdicom.com/downloads.html',
		regex: /Software\/MicroDicomShellExtensionSetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.microdicom.com/downloads/Software/MicroDicomShellExtensionSetup-{version}.exe',
	],
});
