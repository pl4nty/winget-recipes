export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1lck',
		repo: 'Lithe-IDEA',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/1lck/Lithe-IDEA/releases/download/{github.rawTag}/lithe-{version}-windows-amd64-setup.exe',
	],
});
