export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgment-dev',
		repo: 'Tabear',
	},
	urls: [
		'https://github.com/rgment-dev/Tabear/releases/download/v{version}/tabear-installer-{version}-windows-x86_64.exe',
	],
});
