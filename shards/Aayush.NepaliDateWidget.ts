export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aayushlbef',
		repo: 'Tithify',
	},
	urls: [
		'https://github.com/aayushlbef/Tithify/releases/download/v{version}/NepaliDateWidget_Setup.exe',
	],
});
