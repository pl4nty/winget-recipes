export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://disthost.umbrella.com/roaming/upgrade/win/production/manifest.json',
		path: 'nextVersion',
	},
	urls: ['https://disthost.umbrella.com/roaming/upgrade/win/production/{data.downloadFilename}'],
});
