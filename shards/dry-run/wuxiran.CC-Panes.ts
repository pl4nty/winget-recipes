export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wuxiran',
		repo: 'cc-pane',
	},
	urls: [
		'https://github.com/wuxiran/cc-pane/releases/download/v{version}/cc-panes_{version}_x64-setup.exe',
		'https://github.com/wuxiran/cc-pane/releases/download/v{version}/cc-panes_{version}_arm64-setup.exe',
	],
});
