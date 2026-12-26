export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tomotsugu-dev',
		repo: 'Backglance',
	},
	urls: [
		'https://github.com/Tomotsugu-dev/Backglance/releases/download/v{version}/Backglance_{version}_x64-setup.exe',
	],
});
