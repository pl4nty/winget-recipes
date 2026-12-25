export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cristianobleve',
		repo: 'lyra',
	},
	urls: [
		'https://github.com/cristianobleve/lyra/releases/download/{github.rawTag}/lyra-windows-x64.exe',
	],
});
