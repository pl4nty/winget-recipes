export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abdk4Moura',
		repo: 'tunlion',
		tagRegex: /^cli\-v/,
		method: 'api-sort',
		assetRegex: /^(?:filament\-x86_64\-pc\-windows\-msvc\.zip)$/i,
	},
});
