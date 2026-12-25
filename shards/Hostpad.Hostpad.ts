export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hostpad',
		repo: 'Hostpad',
	},
	urls: [
		'https://github.com/Hostpad/Hostpad/releases/download/{github.rawTag}/Hostpad-{version}-win-x64.exe',
	],
});
