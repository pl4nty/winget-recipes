export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xournalpp',
		repo: 'xournalpp',
	},
	urls: [
		'https://github.com/xournalpp/xournalpp/releases/download/v{version}/xournalpp-{version}-windows-setup-AMD64.exe',
		'https://github.com/xournalpp/xournalpp/releases/download/v{version}/xournalpp-{version}-windows-setup-ARM64.exe',
	],
});
