export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getkimchi',
		repo: 'kimchi',
	},
	urls: [
		'https://github.com/getkimchi/kimchi/releases/download/v{version}/kimchi_windows_amd64.zip',
	],
});
