export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://mobaxterm.mobatek.net/download-home-edition.html',
		regex: /(?<link>https?:[^"'\s<>]*?MobaXterm_Installer_v[\d._-]+\.zip)/i,
	},
	urls: ['{captures.link}'],
});
