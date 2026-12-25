export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'influxdata',
		repo: 'telegraf',
	},
	urls: [
		{
			url: 'https://dl.influxdata.com/telegraf/releases/telegraf-{version}_windows_amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
