export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xzorez',
		repo: 'Parpa',
	},
	urls: [
		'https://github.com/Xzorez/Parpa/releases/download/v{version}/Parpa-Setup-{version}-arm64.exe',
		'https://github.com/Xzorez/Parpa/releases/download/v{version}/Parpa-Setup-{version}-x64.exe',
	],
});
