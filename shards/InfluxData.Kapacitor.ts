export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'influxdata',
		repo: 'kapacitor',
	},
	urls: [
		{
			url: 'https://dl.influxdata.com/kapacitor/releases/kapacitor-{version}_windows_amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
