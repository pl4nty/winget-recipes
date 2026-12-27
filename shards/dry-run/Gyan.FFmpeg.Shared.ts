export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GyanD',
		repo: 'codexffmpeg',
	},
	urls: [
		'https://github.com/GyanD/codexffmpeg/releases/download/{version}/ffmpeg-{version}-full_build-shared.zip',
	],
});
