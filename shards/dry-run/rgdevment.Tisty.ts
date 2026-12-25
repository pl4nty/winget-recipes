export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgment-dev',
		repo: 'Tisty',
	},
	urls: [
		'https://github.com/rgment-dev/Tisty/releases/download/v{version}/tisty-installer-{version}-windows-x86_64.exe',
	],
});
