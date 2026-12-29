export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://tuna.am/releases/tuna/',
		regex: /href="v(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://releases.tuna.am/tuna/v{version}/tuna_{version}_windows_arm64.zip',
		'https://releases.tuna.am/tuna/v{version}/tuna_{version}_windows_amd64.zip',
	],
});
