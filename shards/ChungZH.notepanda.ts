export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zirnc',
		repo: 'notepanda',
	},
	urls: [
		'https://github.com/zirnc/notepanda/releases/download/{github.rawTag}/Notepanda.{github.rawTag}.Windows-x64.exe',
	],
});
