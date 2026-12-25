export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FalconNL93',
		repo: 'WslToolbox',
	},
	urls: [
		'https://github.com/FalconNL93/WslToolbox/releases/download/{github.rawTag}/wsltoolbox_{version}_x64_setup.exe',
	],
});
