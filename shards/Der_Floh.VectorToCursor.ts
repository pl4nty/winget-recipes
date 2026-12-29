export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Der-Floh',
		repo: 'VectorToCursor',
	},
	urls: [
		'https://github.com/Der-Floh/VectorToCursor/releases/download/v{version}/VectorToCursor-win-x86-Setup.exe',
		'https://github.com/Der-Floh/VectorToCursor/releases/download/v{version}/VectorToCursor-win-x64-Setup.exe',
		'https://github.com/Der-Floh/VectorToCursor/releases/download/v{version}/VectorToCursor-win-arm64-Setup.exe',
	],
});
