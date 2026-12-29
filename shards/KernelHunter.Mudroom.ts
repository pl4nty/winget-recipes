export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kernel-Hunter',
		repo: 'mudroom',
	},
	urls: [
		'https://github.com/Kernel-Hunter/mudroom/releases/download/v{version}/mudroom-{version}-windows-x86_64.zip',
		'https://github.com/Kernel-Hunter/mudroom/releases/download/v{version}/mudroom-{version}-windows-arm64.zip',
	],
});
