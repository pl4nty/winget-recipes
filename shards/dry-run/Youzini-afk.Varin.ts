export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Astrmira',
		repo: 'Varin',
	},
	urls: [
		'https://github.com/Astrmira/Varin/releases/download/v{version}/Varin-{version}-win-x64.exe',
		'https://github.com/Astrmira/Varin/releases/download/v{version}/Varin-{version}-win-arm64.exe',
	],
});
