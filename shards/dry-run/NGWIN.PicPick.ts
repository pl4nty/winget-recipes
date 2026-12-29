export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.picpick.org/update.html',
		regex: /(\d+(?:\.\d+)+)\/picpick_inst\.exe/i,
	},
	urls: [
		'https://download.picpick.net/{version}/picpick_inst.exe',
		'https://download.picpick.net/{version}/picpick_portable.zip',
	],
});
