export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vyomi-cloud',
		repo: 'appliance',
	},
	urls: [
		'https://github.com/vyomi-cloud/appliance/releases/download/v{version}/vyomi-{version}-x64.msi',
	],
});
