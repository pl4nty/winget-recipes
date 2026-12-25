export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vjousse',
		repo: 'concentre',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/vjousse/concentre/releases/download/{github.rawTag}/pomodorolm_{version}_x64-setup.exe',
	],
});
