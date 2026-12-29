export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marle3003',
		repo: 'mokapi',
	},
	urls: [
		'https://github.com/marle3003/mokapi/releases/download/v{version}/mokapi_v{version}_windows_amd64.zip',
	],
});
