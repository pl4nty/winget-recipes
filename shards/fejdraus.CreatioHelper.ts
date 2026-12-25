export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fejdraus',
		repo: 'CreatioHelper',
		tagRegex: /^desktop\-v/,
	},
	urls: [
		'https://github.com/fejdraus/CreatioHelper/releases/download/{github.rawTag}/CreatioHelper-Desktop-win-x64-{version}.zip',
	],
});
