export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caelyreth',
		repo: 'incipit',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/caelyreth/incipit/releases/download/v{version}/incipit-setup-{version}-amd64.exe',
		'https://github.com/caelyreth/incipit/releases/download/v{version}/incipit-setup-{version}-arm64.exe',
	],
});
