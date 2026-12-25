export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.virtualradarserver.co.uk/Download.aspx',
		regex: /id="server-collapse"[\s\S]*?Version (\d+(?:\.\d+)+)<br/i,
	},
	urls: [
		'https://www.virtualradarserver.co.uk/Files/VirtualRadarSetup-x64.exe',
		'https://www.virtualradarserver.co.uk/Files/VirtualRadarSetup.exe',
	],
});
