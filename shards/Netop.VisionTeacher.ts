export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		'https://s3-eu-west-1.amazonaws.com/netop-vision/releases/NetopVisionTeacherForChromebooks/win32/x64/NetopVisionTeacherForChromebooks-win32-x64.msi',
	],
	state: { source: 'value', value: '{version}' },
});
