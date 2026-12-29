export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://dbeaver.com/product/dbeaver-te-version.xml',
		path: 'version.0.number.0',
	},
	urls: [
		'https://downloads.dbeaver.net/team/{version}/dbeaver-te-{version}-windows-x86_64.exe',
		'https://downloads.dbeaver.net/team/{version}/dbeaver-te-{version}-windows-aarch64.exe',
	],
});
