export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'espensev',
		repo: 'ThemeToggle',
	},
	urls: [
		'https://github.com/espensev/ThemeToggle/releases/download/v{version}/ThemeToggle-Portable.zip',
	],
});
