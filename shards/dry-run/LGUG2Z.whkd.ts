export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LGUG2Z',
		repo: 'whkd',
	},
	urls: [
		'https://github.com/LGUG2Z/whkd/releases/download/v{version}/whkd-{version}-x86_64.msi',
		'https://github.com/LGUG2Z/whkd/releases/download/v{version}/whkd-{version}-aarch64.msi',
	],
});
