export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stanischewski',
		repo: 'WPM',
	},
	urls: [
		'https://github.com/Stanischewski/WPM/releases/download/v{version}/wpm.exe',
	],
});
