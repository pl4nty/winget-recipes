export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skyllc-ai',
		repo: 'UltraFastFileSearch',
	},
	urls: [
		'https://github.com/skyllc-ai/UltraFastFileSearch/releases/download/v{version}/uffs-windows-x64.zip',
	],
});
