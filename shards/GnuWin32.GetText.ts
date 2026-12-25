export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/gettext',
		regex: /\/gettext\/(\d+(?:\.\d+)+)\/gettext-\d+(?:\.\d+)+\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/gnuwin32/files/gettext/{version}/gettext-{version}.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
