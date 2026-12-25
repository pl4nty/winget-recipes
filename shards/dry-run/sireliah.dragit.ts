export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sireliah',
		repo: 'dragit',
	},
	urls: [
		'https://github.com/sireliah/dragit/releases/download/v{version}/dragit_v{version}_windows_x64.zip',
	],
});
