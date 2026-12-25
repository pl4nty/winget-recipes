export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/wiki/webyog/sqlyog-community/Downloads.md',
		regex: /SQLyog Community Edition - (\d+(?:\.\d+)+) \(64-Bit\)/i,
	},
	urls: [
		'https://s3.amazonaws.com/SQLyog_Community/SQLyog+{version}/SQLyog-{version}-0.x64Community.exe',
	],
});
