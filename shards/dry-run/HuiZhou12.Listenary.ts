export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Belief215',
		repo: 'Listenary',
	},
	urls: [
		'https://github.com/Belief215/Listenary/releases/download/v{version}/Listenary_{version}_release_installer.exe',
	],
});
