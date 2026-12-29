export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oxygenxml.com/chemistry-html-to-pdf-converter.html',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://archives.oxygenxml.com/Oxygen/Chemistry/InstData{version}/oxygen-pdf-chemistry.exe',
	],
});
