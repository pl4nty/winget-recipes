export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alper-han',
		repo: 'CrossMacro',
	},
	urls: [
		'https://github.com/alper-han/CrossMacro/releases/download/{github.rawTag}/CrossMacro-{version}-win-x64.exe',
		'https://github.com/alper-han/CrossMacro/releases/download/{github.rawTag}/CrossMacro-{version}-win-arm64.exe',
	],
});
