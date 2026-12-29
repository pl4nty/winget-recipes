export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nirsoft.net/utils/iconsext.html',
		regex: /Versions History<\/h4>[\s\S]+?<tr><td>[^<]+<td>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/iconsext_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.nirsoft.net/utils/iconsext.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
