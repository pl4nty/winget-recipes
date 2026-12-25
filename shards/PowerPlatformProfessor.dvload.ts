export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PowerPlatformProfessor',
		repo: 'dvload',
	},
	urls: [
		'https://github.com/PowerPlatformProfessor/dvload/releases/download/v{version}/dvload.exe',
	],
});
