export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pellucid-pdf.com/downloads/',
		regex: /Pellucid-(\d+(?:\.\d+)+)-win-x64-Setup\.exe/i,
	},
	urls: [
		'https://downloads.pellucid-pdf.com/releases/{version}/Pellucid-{version}-win-x64-Setup.exe',
	],
	releaseNotes: { releaseNotesUrl: 'https://pellucid-pdf.com/downloads/' },
});
