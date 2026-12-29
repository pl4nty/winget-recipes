export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://update-nucleus.atlassian.com/Rovo/80c27f7ff6ac3c5d4c1763c75aa54d6b/latest/win32/x64/Rovo.msi',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
