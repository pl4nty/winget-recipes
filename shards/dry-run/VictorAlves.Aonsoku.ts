export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'victoralvesf',
		repo: 'aonsoku',
	},
	urls: [
		'https://github.com/victoralvesf/aonsoku/releases/download/v{version}/Aonsoku-v{version}-win.exe',
		'https://github.com/victoralvesf/aonsoku/releases/download/v{version}/Aonsoku-v{version}-win-x64.exe',
		'https://github.com/victoralvesf/aonsoku/releases/download/v{version}/Aonsoku-v{version}-win-arm64.exe',
	],
});
