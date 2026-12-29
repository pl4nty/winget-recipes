export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pavlobu',
		repo: 'deskreen',
	},
	urls: [
		'https://github.com/pavlobu/deskreen/releases/download/v{version}/deskreen-ce-{version}-x64.msi',
		'https://github.com/pavlobu/deskreen/releases/download/v{version}/deskreen-ce-{version}-ia32.msi',
		'https://github.com/pavlobu/deskreen/releases/download/v{version}/deskreen-ce-{version}-arm64.msi',
	],
});
