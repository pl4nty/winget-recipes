export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.lazyeval.net/api/v1/repos/oli/rdbms-playground/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://git.lazyeval.net/oli/rdbms-playground/releases/download/{data.tag_name}/rdbms-playground-{data.tag_name}-x86_64-pc-windows-gnu.exe',
		'https://git.lazyeval.net/oli/rdbms-playground/releases/download/{data.tag_name}/rdbms-playground-{data.tag_name}-aarch64-pc-windows-gnullvm.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://git.lazyeval.net/oli/rdbms-playground/releases/tag/{data.tag_name}',
	},
});
