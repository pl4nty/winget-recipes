export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChinaSiro',
		repo: 'aigoni',
	},
	urls: [
		'https://github.com/ChinaSiro/aigoni/releases/download/v{version}/Aigoni-windows-amd64.exe',
	],
});
