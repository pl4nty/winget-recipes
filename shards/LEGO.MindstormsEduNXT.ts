export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://assets.education.lego.com/_/downloads/NXT_Installer_2.1.0_Global_WIN.zip',
		'https://legoeducation.cn/_/downloads/NXT_Installer_2.1.0_Global_WIN.zip',
	],
	state: { source: 'value', value: '{version}' },
});
