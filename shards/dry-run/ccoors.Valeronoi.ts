export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ccoors',
		repo: 'Valeronoi',
	},
	urls: [
		'https://github.com/ccoors/Valeronoi/releases/download/v{version}/Valeronoi-installer-x86_64.exe',
		'https://github.com/ccoors/Valeronoi/releases/download/v{version}/Valeronoi-Windows-portable-x86_64.zip',
	],
});
