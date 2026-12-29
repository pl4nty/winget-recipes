export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://pypi.org/pypi/mitmproxy/json',
		path: 'info.version',
	},
	urls: [
		'https://downloads.mitmproxy.org/{version}/mitmproxy-{version}-windows-x86_64-installer.exe',
	],
});
