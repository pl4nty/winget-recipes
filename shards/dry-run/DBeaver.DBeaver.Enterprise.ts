export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://dbeaver.com/product/dbeaver-ee-version.xml',
		path: 'version.0.number.0',
	},
	urls: [
		'https://downloads.dbeaver.net/enterprise/{version}/dbeaver-ee-{version}-windows-x86_64.exe',
		'https://downloads.dbeaver.net/enterprise/{version}/dbeaver-ee-{version}-windows-aarch64.exe',
	],
});
