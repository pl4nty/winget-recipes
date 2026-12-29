export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgment-dev',
		repo: 'CoPanda',
	},
	urls: [
		'https://github.com/rgment-dev/CoPanda/releases/download/v{version}/copanda-installer-{version}-windows-x86_64.exe',
	],
});
