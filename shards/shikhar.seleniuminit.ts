export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shikhar-batham',
		repo: 'selenium-init-cli',
	},
	urls: [
		{
			url: 'https://github.com/shikhar-batham/selenium-init-cli/releases/download/v{version}/selenium-init-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
