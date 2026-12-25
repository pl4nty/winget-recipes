export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'google',
		repo: 'flatbuffers',
		tagRegex: /-\d{4}-\d{2}-\d{2}-[0-9a-f]+$/,
	},
	urls: [
		'https://github.com/google/flatbuffers/releases/download/{github.rawTag}/Windows.flatc.binary.zip',
	],
});
