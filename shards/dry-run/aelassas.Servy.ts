export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aelassas',
		repo: 'servy',
	},
	urls: [
		'https://github.com/aelassas/servy/releases/download/v{version}/servy-{version}-x64-installer.exe',
		'https://github.com/aelassas/servy/releases/download/v{version}/servy-{version}-arm64-installer.exe',
	],
});
