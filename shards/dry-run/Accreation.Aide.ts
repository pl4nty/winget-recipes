export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'accreation',
		repo: 'aide',
	},
	urls: [
		'https://github.com/accreation/aide/releases/download/v{version}/aide-windows-amd64.exe.zip',
	],
});
