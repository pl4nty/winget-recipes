export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ultracopier.herman-brule.com/',
		regex: /(\d+(?:\.\d+)+)\/ultracopier-windows-x86_64-\d+(?:\.\d+)+-setup\.exe/i,
	},
	urls: [
		'https://ultracopier.herman-brule.com/files/{version}/ultracopier-windows-x86_64-{version}-setup.exe',
		'https://ultracopier.herman-brule.com/files/{version}/ultracopier-windows-x86-{version}-setup.exe',
	],
});
