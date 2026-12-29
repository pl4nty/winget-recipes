export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.aws.amazon.com/athena/latest/ug/odbc-v2-driver.html',
		regex: /Windows\/AmazonAthenaODBC-(\d+(?:\.\d+)+)-windows-amd64\.msi/i,
	},
	urls: [
		'https://aws-analytics-downloads-us-east-1.s3.us-east-1.amazonaws.com/athena/ODBC/v{version}/Windows/AmazonAthenaODBC-{version}-windows-amd64.msi',
	],
});
