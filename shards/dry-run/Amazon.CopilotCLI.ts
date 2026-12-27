export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aws',
		repo: 'copilot-cli',
	},
	urls: [
		{
			url: 'https://github.com/aws/copilot-cli/releases/download/v{version}/copilot-windows.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
