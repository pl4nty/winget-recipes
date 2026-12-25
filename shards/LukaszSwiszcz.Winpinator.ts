export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'swiszczoo',
		repo: 'winpinator',
	},
	urls: [
		'https://github.com/swiszczoo/winpinator/releases/download/{github.rawTag}/winpinator_setup_{version}_x64.exe',
		'https://github.com/swiszczoo/winpinator/releases/download/{github.rawTag}/winpinator_setup_{version}_x86.exe',
	],
});
