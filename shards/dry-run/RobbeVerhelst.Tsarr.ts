export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robbeverhelst',
		repo: 'tsarr',
	},
	urls: [
		'https://github.com/robbeverhelst/tsarr/releases/download/v{version}/tsarr-windows-x64.exe',
	],
});
