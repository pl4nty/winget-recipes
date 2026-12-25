export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alex313031',
		repo: 'Mercury',
		tagRegex: /^v?\./,
	},
	urls: [
		'https://github.com/Alex313031/Mercury/releases/download/{github.rawTag}/mercury_{version}_win64_AVX2_installer.exe',
	],
});
