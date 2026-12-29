export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://aws.amazon.com/verified-access/connectivity-client-download/',
		regex: /\.com\/awsmcc\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://d1wo6wuaox5vq3.cloudfront.net/windows-x86_64/{version}/ConnectivityClientInstaller.msi',
	],
});
