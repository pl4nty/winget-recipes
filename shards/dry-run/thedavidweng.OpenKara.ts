export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thedavidweng',
		repo: 'OpenKara',
	},
	urls: [
		'https://github.com/thedavidweng/OpenKara/releases/download/v{version}/OpenKara_{version}_x64-setup.exe',
	],
});
