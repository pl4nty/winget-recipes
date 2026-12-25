export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hissenit.com/en/products/crococryptmirror/download-encryption-freeware.html',
		regex: /CrococryptMirror Portable (\d+(?:\.\d+)+)<br/i,
	},
	urls: [
		{
			url: 'https://www.hissenit.com/assets/downloads/CrococryptMirror-Portable.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
