export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.untis.at/fileadmin/downloads/2026/releasenotes.html',
		regex: /\s*Version\s*(\d+)/i,
	},
	urls: [
		'https://www.untis.at/fileadmin/downloads/{version}/SetupUntis{version}.exe',
		'https://www.untis.at/fileadmin/downloads/{version}/SetupUntis{version}-x64.exe',
	],
});
