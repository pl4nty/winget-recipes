export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'try2love',
		repo: 'codex-mobile-bridge',
	},
	urls: [
		'https://github.com/try2love/codex-mobile-bridge/releases/download/v{version}/Codex-Mobile-Bridge-{version}-Windows-x64-Setup.exe',
	],
});
