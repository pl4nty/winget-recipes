export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://packages.element.io/desktop/update/win32/x64/RELEASES',
		regex: /-desktop-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://packages.element.io/desktop/install/win32/x64/Element%20Setup%20{version}.exe',
		'https://packages.element.io/desktop/install/win32/arm64/Element%20Setup%20{version}.exe',
	],
});
