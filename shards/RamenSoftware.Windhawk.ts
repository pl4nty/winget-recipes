export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ramensoftware',
		repo: 'windhawk',
	},
	urls: [
		{
			url: 'https://github.com/ramensoftware/windhawk/releases/download/v{version}/windhawk_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
