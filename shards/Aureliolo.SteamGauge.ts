export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aureliolo',
		repo: 'steamgauge',
	},
	urls: [
		'https://github.com/Aureliolo/steamgauge/releases/download/v{version}/steamgauge-{version}-windows-x64-setup.exe',
	],
});
