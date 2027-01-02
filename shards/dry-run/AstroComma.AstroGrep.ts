export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/astrogrep/rss?path=/AstroGrep%20(Win32)',
		regex:
			/\/AstroGrep%20%28Win32%29\/AstroGrep%20v(\d+(?:\.\d+)+)\/AstroGrep_Setup_v\d+(?:\.\d+)+\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/astrogrep/files/AstroGrep%20(Win32)/AstroGrep%20v{version}/AstroGrep_Setup_v{version}.exe/download',
	],
});
