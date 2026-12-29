export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Licoy',
		repo: 'huncrow',
	},
	urls: [
		'https://github.com/Licoy/huncrow/releases/download/v{version}/huncrow-setup-{version}-amd64.exe',
		'https://github.com/Licoy/huncrow/releases/download/v{version}/huncrow-setup-{version}-arm64.exe',
	],
});
