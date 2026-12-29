export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://download.dremio.com/arrow-flight-sql-odbc-driver/arrow-flight-sql-odbc-LATEST-win64.msi',
		],
		regex: /t-sql-odbc-driver\/(\d+(?:\.\d+)+)/i,
	},
});
