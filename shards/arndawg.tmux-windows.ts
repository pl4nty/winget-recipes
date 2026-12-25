export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arndawg',
		repo: 'tmux-windows',
	},
	urls: [
		{
			url: 'https://github.com/arndawg/tmux-windows/releases/download/{github.rawTag}/tmux-windows-v{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
