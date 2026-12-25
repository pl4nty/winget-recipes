export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codexu',
		repo: 'note-gen',
		tagRegex: /^note-gen-v/,
	},
	urls: [
		'https://github.com/codexu/note-gen/releases/download/{github.rawTag}/NoteGen_{version}_x64-setup.exe',
		'https://github.com/codexu/note-gen/releases/download/{github.rawTag}/NoteGen_{version}_x64_en-US.msi',
	],
});
