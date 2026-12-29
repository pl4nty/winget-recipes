export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'adobe',
		repo: 'brackets',
		tagRegex: /^release-/,
	},
	urls: [
		{
			url: 'https://github.com/adobe/brackets/releases/download/{github.rawTag}/Brackets.Release.{version}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
