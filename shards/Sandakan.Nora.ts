export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sandakan',
		repo: 'Nora',
		tagRegex: /-stable$/,
	},
	urls: [
		'https://github.com/Sandakan/Nora/releases/download/{github.rawTag}/Nora.{github.rawTag}-win-x64.exe',
		'https://github.com/Sandakan/Nora/releases/download/{github.rawTag}/Nora.{github.rawTag}-win.exe',
		'https://github.com/Sandakan/Nora/releases/download/{github.rawTag}/Nora.{github.rawTag}-win-arm64.exe',
	],
});
