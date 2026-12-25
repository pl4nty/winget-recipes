export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.memurai.com/download',
		regex: /MEMURAI_VALKEY_WINDOWS_VERSION_SHORT">(\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://dist.memurai.com/releases/Memurai-Developer/{version}/Memurai-Developer-v{version}.msi',
	],
});
