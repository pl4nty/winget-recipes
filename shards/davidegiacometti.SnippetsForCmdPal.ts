export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'davidegiacometti',
		repo: 'CmdPal-Extensions',
		tagRegex: /^sn\-/,
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/davidegiacometti/CmdPal-Extensions/releases/download/{github.rawTag}/DavideGiacometti.SnippetsForCmdPal_{version}.0_arm64__vmjk9v3vswc4e.msix',
		'https://github.com/davidegiacometti/CmdPal-Extensions/releases/download/{github.rawTag}/DavideGiacometti.SnippetsForCmdPal_{version}.0_x64__vmjk9v3vswc4e.msix',
	],
});
