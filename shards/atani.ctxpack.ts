export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atani',
		repo: 'ctxpack',
		tagRegex: /^ctxpack\-v/,
	},
	urls: [
		'https://github.com/atani/ctxpack/releases/download/{github.rawTag}/ctxpack_{version}_windows_amd64.zip',
		'https://github.com/atani/ctxpack/releases/download/{github.rawTag}/ctxpack_{version}_windows_arm64.zip',
	],
});
