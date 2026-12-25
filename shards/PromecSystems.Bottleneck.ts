export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bottleneckonline',
		repo: 'Bottleneck-downloads',
	},
	urls: [
		'https://github.com/Bottleneckonline/Bottleneck-downloads/releases/download/{github.rawTag}/Bottleneck-{version}-Setup.exe',
	],
});
