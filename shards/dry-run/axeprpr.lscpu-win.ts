export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axeprpr',
		repo: 'lscpu-win',
	},
	urls: [
		'https://github.com/axeprpr/lscpu-win/releases/download/v{version}/lscpu-win_v{version}_windows_amd64.zip',
	],
});
