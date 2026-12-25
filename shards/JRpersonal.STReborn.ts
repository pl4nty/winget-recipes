export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JRpersonal',
		repo: 'streborn',
	},
	urls: [
		'https://github.com/JRpersonal/streborn/releases/download/{github.rawTag}/STR-Windows.exe',
	],
});
