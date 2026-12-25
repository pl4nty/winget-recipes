export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pawelsalawa',
		repo: 'letos',
		method: 'api-sort',
		perPage: 50,
		tagRegex: /^(?=3\.)/,
	},
	urls: [
		'https://github.com/pawelsalawa/letos/releases/download/{github.rawTag}/SQLiteStudio-{version}-windows-x86-installer.exe',
		'https://github.com/pawelsalawa/letos/releases/download/{github.rawTag}/SQLiteStudio-{version}-windows-x64-installer.exe',
	],
});
