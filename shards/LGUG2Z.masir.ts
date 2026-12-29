export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LGUG2Z',
		repo: 'masir',
	},
	urls: [
		'https://github.com/LGUG2Z/masir/releases/download/v{version}/masir-{version}-x86_64.msi',
		'https://github.com/LGUG2Z/masir/releases/download/v{version}/masir-{version}-aarch64.msi',
	],
});
