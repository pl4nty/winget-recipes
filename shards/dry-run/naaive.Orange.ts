export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'naaive',
		repo: 'orange',
		tagRegex: /^orange-v/,
	},
	urls: [
		'https://github.com/naaive/orange/releases/download/{github.rawTag}/Orange_{version}_x64_en-US.msi',
	],
});
