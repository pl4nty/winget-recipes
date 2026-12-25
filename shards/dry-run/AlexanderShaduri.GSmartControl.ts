export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ashaduri',
		repo: 'gsmartcontrol',
	},
	urls: [
		'https://github.com/ashaduri/gsmartcontrol/releases/download/v{version}/gsmartcontrol-{version}-win32.exe',
		'https://github.com/ashaduri/gsmartcontrol/releases/download/v{version}/gsmartcontrol-{version}-win64.exe',
	],
});
