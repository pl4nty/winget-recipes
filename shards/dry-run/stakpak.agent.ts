export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stakpak',
		repo: 'agent',
	},
	urls: [
		'https://github.com/stakpak/agent/releases/download/v{version}/stakpak-windows-x86_64.zip',
	],
});
