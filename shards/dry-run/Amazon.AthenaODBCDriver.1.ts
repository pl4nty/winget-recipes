export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.aws.amazon.com/athena/latest/ug/connect-with-odbc-driver-and-documentation-download-links.html',
		regex:
			/href=\"https:\/\/downloads\.athena\.us-east-1\.amazonaws\.com\/drivers\/ODBC\/SimbaAthenaODBC_(\d+(?:\.\d+)+)\/Windows\/SimbaAthena_\d+(?:\.\d+)+_64-bit\.msi\"/i,
	},
	urls: [
		'https://downloads.athena.us-east-1.amazonaws.com/drivers/ODBC/SimbaAthenaODBC_{version}/Windows/SimbaAthena_{version}_32-bit.msi',
		'https://downloads.athena.us-east-1.amazonaws.com/drivers/ODBC/SimbaAthenaODBC_{version}/Windows/SimbaAthena_{version}_64-bit.msi',
	],
});
