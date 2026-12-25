export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cue-lang',
		repo: 'cue',
	},
	urls: [
		'https://github.com/cue-lang/cue/releases/download/v{version}/cue_v{version}_windows_amd64.zip',
		'https://github.com/cue-lang/cue/releases/download/v{version}/cue_v{version}_windows_arm64.zip',
	],
});
