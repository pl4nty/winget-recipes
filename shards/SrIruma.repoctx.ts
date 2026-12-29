export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SrIruma',
		repo: 'repoctx',
	},
	urls: [
		'https://github.com/SrIruma/repoctx/releases/download/v{version}/repoctx_windows_amd64.exe',
		'https://github.com/SrIruma/repoctx/releases/download/v{version}/repoctx_windows_arm64.exe',
	],
});
