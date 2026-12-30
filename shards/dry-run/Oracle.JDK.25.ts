export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://java.oraclecloud.com/currentJavaReleases/25',
		path: 'releaseVersion',
	},
	urls: ['https://download.oracle.com/java/25/archive/jdk-{version}_windows-x64_bin.msi'],
});
