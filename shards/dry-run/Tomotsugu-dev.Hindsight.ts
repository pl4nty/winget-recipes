export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tomotsugu-dev',
		repo: 'Hindsight',
	},
	urls: [
		'https://github.com/Tomotsugu-dev/Hindsight/releases/download/v{version}/hindsight_{version}_x64-setup.exe',
	],
});
