export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lihongjie0209',
		repo: 'nssm-rs',
	},
	urls: [
		'https://github.com/lihongjie0209/nssm-rs/releases/download/v{version}/nssm-rs-v{version}-windows-x64.zip',
	],
});
