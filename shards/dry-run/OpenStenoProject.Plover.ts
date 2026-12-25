export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opensteno',
		repo: 'plover',
	},
	urls: [
		'https://github.com/opensteno/plover/releases/download/v{version}/plover-{version}-win64.setup.exe',
	],
});
