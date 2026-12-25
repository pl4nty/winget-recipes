export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.influxdata.com/influxdb/cloud/reference/cli/influx/',
		regex:
			/dl\.influxdata\.com\/influxdb\/releases\/influxdb2-client-(\d+(?:\.\d+)+)-windows-amd64\.zip/i,
	},
	urls: [
		{
			url: 'https://dl.influxdata.com/influxdb/releases/influxdb2-client-{version}-windows-amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
