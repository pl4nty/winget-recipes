export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://file.appeon.com/download/APB/2022/R3/GA/build_3397/PowerServerToolkit-2022R3-3397-EN.zip',
	],
	state: { source: 'value', value: '{version}' },
});
