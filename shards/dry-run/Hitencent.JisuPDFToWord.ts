export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pc.jisupdftoword.com/',
		regex: /dl\.jisupdftoword\.com\/jisupdftoword_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://dl.jisupdftoword.com/jisupdftoword_setup_{version}.exe',
			overrides: { Architecture: 'x86' },
		},
	],
});
