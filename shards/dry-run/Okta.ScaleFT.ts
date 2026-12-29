export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dist.scaleft.com/repos/windows/stable/amd64/windows-client/dull.json',
		path: 'releases.0.version',
	},
	urls: [
		'https://dist.scaleft.com/repos/windows/stable/amd64/windows-client/v{version}/ScaleFT-{version}.msi',
	],
});
