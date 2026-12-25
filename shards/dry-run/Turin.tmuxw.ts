export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'turin-dev',
		repo: 'tmux-windows',
	},
	urls: [
		'https://github.com/turin-dev/tmux-windows/releases/download/v{version}/tmuxw-{version}-setup.exe',
	],
});
