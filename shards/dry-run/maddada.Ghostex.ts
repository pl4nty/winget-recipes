export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maddada',
		repo: 'Ghostex',
	},
	urls: [
		'https://github.com/maddada/Ghostex/releases/download/v{version}/ghostex-{version}-windows-x64.exe',
		'https://github.com/maddada/Ghostex/releases/download/v{version}/ghostex-{version}-windows-arm64.exe',
	],
});
