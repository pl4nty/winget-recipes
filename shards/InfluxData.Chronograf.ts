export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'influxdata',
		repo: 'chronograf',
	},
	urls: [
		{
			url: 'https://dl.influxdata.com/chronograf/releases/chronograf-{version}_windows_amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
