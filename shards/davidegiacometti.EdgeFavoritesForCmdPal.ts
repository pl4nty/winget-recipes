export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'davidegiacometti',
		repo: 'CmdPal-Extensions',
		tagRegex: /^ef\-/,
	},
	urls: [
		'https://github.com/davidegiacometti/CmdPal-Extensions/releases/download/{github.rawTag}/DavideGiacometti.EdgeFavoritesForCmdPal_{version}.0_arm64__vmjk9v3vswc4e.msix',
		'https://github.com/davidegiacometti/CmdPal-Extensions/releases/download/{github.rawTag}/DavideGiacometti.EdgeFavoritesForCmdPal_{version}.0_x64__vmjk9v3vswc4e.msix',
	],
});
