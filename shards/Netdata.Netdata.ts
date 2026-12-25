export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'netdata',
		repo: 'netdata',
	},
	urls: [
		'https://github.com/netdata/netdata/releases/download/v{version}/netdata-v{version}-x64.msi',
	],
});
