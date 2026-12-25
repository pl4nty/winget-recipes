export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ayangweb',
		repo: 'BongoCat',
	},
	urls: [
		'https://github.com/ayangweb/BongoCat/releases/download/v{version}/BongoCat_{version}_x64.exe',
	],
});
