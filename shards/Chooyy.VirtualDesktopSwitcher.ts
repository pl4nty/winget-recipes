export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'choyy',
		repo: 'VirtualDesktopSwitcher',
	},
	urls: [
		{
			url: 'https://github.com/choyy/VirtualDesktopSwitcher/releases/download/{github.rawTag}/VirtualDesktopSwitcher.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
