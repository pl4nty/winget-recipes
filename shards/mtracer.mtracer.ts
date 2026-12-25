export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mtracer-project',
		repo: 'mtracer',
	},
	urls: [
		'https://github.com/mtracer-project/mtracer/releases/download/v{version}/mtracer_{version}_Windows_arm64.zip',
		'https://github.com/mtracer-project/mtracer/releases/download/v{version}/mtracer_{version}_Windows_x86_64.zip',
	],
});
