export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Skyflash',
		repo: 'RoboXCopy',
	},
	urls: [
		'https://github.com/Skyflash/RoboXCopy/releases/download/v{version}/RoboXCopy.exe',
	],
});
