export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stacklok',
		repo: 'frizbee',
	},
	urls: [
		'https://github.com/stacklok/frizbee/releases/download/v{version}/frizbee_{version}_windows_amd64.zip',
		'https://github.com/stacklok/frizbee/releases/download/v{version}/frizbee_{version}_windows_arm64.zip',
	],
});
