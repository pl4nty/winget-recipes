export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MidnightLayersStudio',
		repo: 'rgbart',
	},
	urls: [
		'https://github.com/MidnightLayersStudio/rgbart/releases/download/v{version}/rgbart.exe',
	],
});
