export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://dbeaver.com/product/dbeaver-ue-version.xml',
		path: 'version.0.number.0',
	},
	urls: [
		'https://downloads.dbeaver.net/ultimate/{version}/dbeaver-ue-{version}-windows-x86_64.exe',
		'https://downloads.dbeaver.net/ultimate/{version}/dbeaver-ue-{version}-windows-aarch64.exe',
	],
});
