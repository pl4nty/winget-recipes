export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dl.dagger.io/dagger/latest_version',
		regex: /^v?([\d.]+(?:-[\w.]+)?)/i,
	},
	urls: [
		'https://dl.dagger.io/dagger/releases/{version}/dagger_v{version}_windows_arm64.zip',
		'https://dl.dagger.io/dagger/releases/{version}/dagger_v{version}_windows_amd64.zip',
	],
});
