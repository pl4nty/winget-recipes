export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.progdvb.com/media_cs.html',
		regex: /files\.progdvb\.com\/server\/pms_large\.(\d+\.\d+)\.x64\.exe/i,
	},
	urls: [
		'https://files.progdvb.com/server/pms_large.{version}.exe',
		'https://files.progdvb.com/server/pms_large.{version}.x64.exe',
	],
});
