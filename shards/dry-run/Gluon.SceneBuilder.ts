export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gluonhq',
		repo: 'scenebuilder',
	},
	urls: [
		'https://github.com/gluonhq/scenebuilder/releases/download/{version}/SceneBuilder-{version}.msi',
	],
});
