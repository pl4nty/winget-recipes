export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://mobaxterm.mobatek.net/download-home-edition.html',
		regex: /(?<link>https?:[^"'\s<>]*?MobaXterm_Installer_v[\d._-]+\.zip)/i,
	},
	urls: [{ url: '{captures.link}', nestedInstallerMatches: ['MobaXterm_installer_*.msi'] }],
});
