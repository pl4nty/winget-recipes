export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/shman.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		'https://www.nirsoft.net/utils/shman-x64.zip',
		{
			url: 'https://www.nirsoft.net/utils/shman.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.nirsoft.net/utils/shman.html#:~:text=Versions%20History',
	},
	replace: true,
});
