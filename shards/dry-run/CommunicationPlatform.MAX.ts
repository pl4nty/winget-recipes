export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.max.ru/win/release/MAX.msi'],
});
