export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wfrog',
		repo: 'wfrog',
		tagRegex: /^wfrog-/,
	},
	urls: [
		'https://github.com/wfrog/wfrog/releases/download/{github.rawTag}/wfrog_{version}_win32.zip',
	],
});
