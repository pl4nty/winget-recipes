export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fei-Craft',
		repo: 'DS-Bot',
	},
	urls: [
		'https://github.com/Fei-Craft/DS-Bot/releases/download/v{version}/DS-Bot-{version}-win-x64.exe',
	],
});
