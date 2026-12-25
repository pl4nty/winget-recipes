export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'guzmandrade-dev',
		repo: 'simple-dap-gui',
	},
	urls: [
		'https://github.com/guzmandrade-dev/simple-dap-gui/releases/download/v{version}/simple-dap-gui-Setup-{version}.exe',
		'https://github.com/guzmandrade-dev/simple-dap-gui/releases/download/v{version}/simple-dap-gui-{version}.exe',
	],
});
