export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/flex',
		regex:
			/\/gnuwin32\/files\/flex\/(?<dir>(?<version>\d+(?:\.\d+)+[a-z]?)-\d+)\/flex-[^/]+\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/gnuwin32/files/flex/{captures.dir}/flex-{captures.dir}.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
