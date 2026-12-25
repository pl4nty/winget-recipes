export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://desktop.userapi.com/win32/master/vk_setup.exe',
		'https://desktop.userapi.com/win64/master/vk_setup.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://desktop.userapi.com/win64/master/vk_setup.exe',
		header: 'last-modified',
		method: 'get',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://vk.com/messenger',
	},
	replace: true,
});
