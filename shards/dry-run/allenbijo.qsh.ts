export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'allenbijo',
		repo: 'QuickSSH-terminal',
	},
	urls: [
		'https://github.com/allenbijo/QuickSSH-terminal/releases/download/v{version}/qsh_windows_amd64.zip',
	],
});
