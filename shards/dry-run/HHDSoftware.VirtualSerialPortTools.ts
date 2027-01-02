export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hhdsoftware.com/virtual-serial-port-tools/history',
		regex: />\s*<span>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://hhdsoftware.com/download/virtual-serial-port-tools.exe',
		'https://hhdsoftware.com/download/virtual-serial-port-tools-arm64.exe',
	],
});
