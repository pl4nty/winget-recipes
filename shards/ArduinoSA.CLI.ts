export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arduino',
		repo: 'arduino-cli',
	},
	urls: [
		'https://github.com/arduino/arduino-cli/releases/download/{github.rawTag}/arduino-cli_{version}_Windows_64bit.msi',
	],
});
