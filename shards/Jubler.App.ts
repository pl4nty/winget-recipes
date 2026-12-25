export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'teras',
		repo: 'Jubler',
	},
	urls: [
		'https://github.com/teras/Jubler/releases/download/{github.rawTag}/Jubler-{version}-x64.exe',
	],
});
