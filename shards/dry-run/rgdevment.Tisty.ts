export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgdevment',
		repo: 'Tisty',
	},
	urls: [
		'https://github.com/rgdevment/Tisty/releases/download/v{version}/tisty-installer-{version}-windows-x86_64.exe',
	],
});
