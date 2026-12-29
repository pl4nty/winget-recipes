export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tracer-Cloud',
		repo: 'opensre',
	},
	urls: [
		'https://github.com/Tracer-Cloud/opensre/releases/download/v{version}/opensre_{version}_windows-x64.zip',
	],
});
