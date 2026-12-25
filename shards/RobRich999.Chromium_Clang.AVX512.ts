export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RobRich999',
		repo: 'Chromium_Clang',
		method: 'api-list',
		perPage: 100,
		tagRegex: /-r\d+-win64-avx512$/,
	},
	urls: [
		'https://github.com/RobRich999/Chromium_Clang/releases/download/{github.rawTag}/mini_installer.exe',
	],
});
