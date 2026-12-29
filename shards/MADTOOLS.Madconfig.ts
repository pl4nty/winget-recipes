export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mahadyusufitfort-hue',
		repo: 'madconfig-releases',
	},
	urls: [
		'https://github.com/mahadyusufitfort-hue/madconfig-releases/releases/download/v{version}/Madconfig-Setup-{version}.exe',
	],
});
