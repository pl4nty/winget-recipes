export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'biliup',
		repo: 'biliup-app',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/biliup/biliup-app/releases/download/{github.rawTag}/biliup-app_{version}_x64-setup.exe',
		'https://github.com/biliup/biliup-app/releases/download/{github.rawTag}/biliup-app_{version}_x64_en-US.msi',
	],
});
