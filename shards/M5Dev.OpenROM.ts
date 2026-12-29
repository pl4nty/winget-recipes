export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M5Devs',
		repo: 'OpenROM',
	},
	urls: [
		'https://github.com/M5Devs/OpenROM/releases/download/v{version}/OpenROM-v{version}-Setup.exe',
	],
});
