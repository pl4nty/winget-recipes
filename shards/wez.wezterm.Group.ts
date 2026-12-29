export default {
	'wez.wezterm': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'wezterm',
			repo: 'wezterm',
			tagRegex: /^(?=\d{8}-\d{6}-[0-9a-f]{8}$)/,
		},
		urls: [
			'https://github.com/wezterm/wezterm/releases/download/{github.rawTag}/WezTerm-{github.rawTag}-setup.exe',
		],
	}),
	'wez.wezterm.nightly': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			'https://github.com/wezterm/wezterm/releases/download/nightly/WezTerm-nightly-setup.exe',
		],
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
	}),
};
