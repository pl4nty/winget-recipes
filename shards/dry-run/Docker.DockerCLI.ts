export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.docker.com/win/static/stable/x86_64/',
		regex: /docker-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://download.docker.com/win/static/stable/x86_64/docker-{version}.zip',
		'https://download.docker.com/win/static/stable/aarch64/docker-{version}.zip',
	],
});
