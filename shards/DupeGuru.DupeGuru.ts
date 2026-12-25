export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arsenetar',
		repo: 'dupeguru',
	},
	urls: [
		'https://github.com/arsenetar/dupeguru/releases/download/{github.rawTag}/dupeGuru_win32_{version}.exe',
		'https://github.com/arsenetar/dupeguru/releases/download/{github.rawTag}/dupeGuru_win64_{version}.exe',
	],
});
