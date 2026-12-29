export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.cloud.google.com/bigquery/docs/reference/odbc-jdbc-drivers',
		regex: /odbc\/SimbaODBCDriverforGoogleBigQuery32_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://storage.googleapis.com/simba-bq-release/odbc/SimbaODBCDriverforGoogleBigQuery32_{version}.msi',
		'https://storage.googleapis.com/simba-bq-release/odbc/SimbaODBCDriverforGoogleBigQuery64_{version}.msi',
	],
});
