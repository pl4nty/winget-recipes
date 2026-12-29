export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flamingo-stack',
		repo: 'openframe-oss-frontend',
	},
	urls: [
		'https://github.com/flamingo-stack/openframe-oss-frontend/releases/download/{version}/OpenFrame-Console_{version}_x64-setup.exe',
		'https://github.com/flamingo-stack/openframe-oss-frontend/releases/download/{version}/OpenFrame-Console_{version}_arm64-setup.exe',
	],
});
