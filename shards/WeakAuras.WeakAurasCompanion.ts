export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WeakAuras',
		repo: 'WeakAuras-Companion',
	},
	urls: [
		{
			url: 'https://github.com/WeakAuras/WeakAuras-Companion/releases/download/v{version}/WeakAuras-Companion-Setup-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
