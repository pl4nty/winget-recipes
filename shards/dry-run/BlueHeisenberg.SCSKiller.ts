export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlueHeisenberg',
		repo: 'SCSKiller',
	},
	urls: [
		'https://github.com/BlueHeisenberg/SCSKiller/releases/download/v{version}/SCSKiller-Setup.exe',
	],
});
