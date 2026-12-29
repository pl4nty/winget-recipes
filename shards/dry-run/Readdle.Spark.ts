export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.sparkmailapp.com/Spark3/win/dist/appcast.xml',
		regex: /(?<version>\d+(?:\.\d+)+)\.(?<build>\d+)\/Spark\.exe/i,
	},
	urls: ['https://downloads.sparkmailapp.com/Spark3/win/dist/{version}.{captures.build}/Spark.exe'],
});
