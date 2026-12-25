export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jaegertracing',
		repo: 'jaeger',
	},
	urls: [
		'https://github.com/jaegertracing/jaeger/releases/download/v{version}/jaeger-{version}-windows-amd64.zip',
	],
});
