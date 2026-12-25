export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://get.testcontainers.cloud/download/client/stable/testcontainers-desktop_windows_x86-64.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://get.testcontainers.cloud/download/client/stable/testcontainers-desktop_windows_x86-64.msi',
		header: 'etag',
	},
	replace: true,
});
