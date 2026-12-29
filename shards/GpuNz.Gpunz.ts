export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gpunz',
		repo: 'gpunz-cli',
	},
	urls: [
		'https://github.com/gpunz/gpunz-cli/releases/download/v{version}/gpunz-windows-amd64.exe',
		'https://github.com/gpunz/gpunz-cli/releases/download/v{version}/gpunz-windows-arm64.exe',
	],
});
