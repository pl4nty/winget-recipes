export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smallstep',
		repo: 'certificates',
	},
	urls: [
		'https://github.com/smallstep/certificates/releases/download/v{version}/step-ca_windows_{version}_amd64.zip',
	],
});
