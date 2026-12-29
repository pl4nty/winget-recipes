const url = 'https://downloads.cloudflareclient.com/v1/update/json/windows/ga';

export default defineShard({
	strategy: 'json',
	json: { url, path: 'items.0.version' },
	version: ({ version }) => version.slice(2),
	urls: ['items.0.packageURL'],
});
