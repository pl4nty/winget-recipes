export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lemueldls',
		repo: 'typbase',
		tagRegex: /^typbase-v/,
	},
	urls: [
		'https://github.com/lemueldls/typbase/releases/download/{github.rawTag}/Typbase_{version}_x64.exe',
	],
});
