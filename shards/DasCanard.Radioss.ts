export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DasCanard',
		repo: 'radioss',
	},
	urls: [
		'https://github.com/DasCanard/radioss/releases/download/{github.rawTag}/Radioss.{version}.msi',
	],
});
