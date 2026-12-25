export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gluonhq',
		repo: 'scenebuilder',
		method: 'api-sort',
		tagRegex: /^(?=18\.)/,
	},
	urls: [
		'https://download2.gluonhq.com/scenebuilder/{version}/install/win/SceneBuilder-{version}.msi',
	],
});
