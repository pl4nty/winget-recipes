export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aquasecurity',
		repo: 'trivy',
	},
	urls: [
		'https://github.com/aquasecurity/trivy/releases/download/v{version}/trivy_{version}_windows-64bit.zip',
	],
});
