export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opengisch',
		repo: 'QField',
	},
	urls: [
		'https://github.com/opengisch/QField/releases/download/v{version}/qfield-v{version}-windows-x64.msi',
		'https://github.com/opengisch/QField/releases/download/v{version}/qfield-v{version}-windows-arm64.msi',
	],
});
