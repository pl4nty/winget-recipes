export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://github.com/wezterm/wezterm/releases/download/nightly/WezTerm-nightly-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://github.com/wezterm/wezterm/releases/download/nightly/WezTerm-nightly-setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		source: 'github',
		owner: 'wezterm',
		repo: 'wezterm',
		tag: 'nightly',
	},
	replace: true,
});
