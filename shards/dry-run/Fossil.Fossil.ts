export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fossil-scm.org/home/uv/download.js',
		regex: /"title":\s*?"Version (\d+(?:\.\d+)+)\s*?\(/i,
	},
	urls: [
		'https://fossil-scm.org/home/uv/fossil-w64-{version}.zip',
		'https://fossil-scm.org/home/uv/fossil-w32-{version}.zip',
	],
});
