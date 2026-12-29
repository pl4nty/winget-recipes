function influxDB(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://docs.influxdata.com/influxdb3/${page}/install/`,
			regex: new RegExp(
				String.raw`dl\.influxdata\.com\/influxdb\/releases\/influxdb3-${page}-(\d+(?:\.\d+)+)-windows_amd64\.zip`,
				'i',
			),
		},
		urls: [
			{
				url: `https://dl.influxdata.com/influxdb/releases/influxdb3-${page}-{version}-windows_amd64.zip`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'InfluxData.InfluxDB.CLI': defineShard({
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
	}),
	'InfluxData.InfluxDB.Core': influxDB('core'),
	'InfluxData.InfluxDB.Enterprise': influxDB('enterprise'),
};
