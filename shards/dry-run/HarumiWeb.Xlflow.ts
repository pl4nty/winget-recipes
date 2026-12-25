export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'harumiWeb',
		repo: 'xlflow',
	},
	urls: [
		'https://github.com/harumiWeb/xlflow/releases/download/v{version}/xlflow_windows_x86_64.zip',
	],
});
