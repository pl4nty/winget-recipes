export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Saimun-jd',
		repo: 'spotglow',
	},
	urls: [
		'https://github.com/Saimun-jd/spotglow/releases/download/v{version}/SpotGlow_{version}_x64-setup.exe',
	],
});
