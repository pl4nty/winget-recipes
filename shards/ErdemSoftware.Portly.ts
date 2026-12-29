export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erdemsoftware',
		repo: 'portly',
	},
	urls: [
		'https://github.com/erdemsoftware/portly/releases/download/v{version}/Portly-{version}-win10-11-setup.exe',
	],
});
