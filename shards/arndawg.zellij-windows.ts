export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arndawg',
		repo: 'zellij-windows',
	},
	urls: [
		{
			url: 'https://github.com/arndawg/zellij-windows/releases/download/{github.rawTag}/zellij-windows-v{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
