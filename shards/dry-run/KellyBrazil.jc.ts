export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kellyjonbrazil',
		repo: 'jc',
	},
	urls: ['https://github.com/kellyjonbrazil/jc/releases/download/v{version}/jc-{version}.msi'],
});
