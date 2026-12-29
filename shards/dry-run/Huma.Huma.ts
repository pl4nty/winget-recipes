export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'langchou',
		repo: 'huma',
	},
	urls: [
		'https://github.com/langchou/huma/releases/download/v{version}/Huma-windows-x64-setup.exe',
	],
});
