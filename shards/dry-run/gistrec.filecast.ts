export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gistrec',
		repo: 'filecast',
	},
	urls: [
		'https://github.com/gistrec/filecast/releases/download/{github.rawTag}/filecast-windows-x86_64.exe',
	],
});
