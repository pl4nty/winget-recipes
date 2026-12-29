export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LadsonDavid',
		repo: 'Malveon',
	},
	urls: [
		'https://github.com/LadsonDavid/Malveon/releases/download/v{version}/malveon-windows-amd64.exe',
	],
});
